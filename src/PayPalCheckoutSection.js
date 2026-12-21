import React, { Component, useEffect, useState, useCallback, useRef } from 'react';
import {
  PayPalButtons,
  PayPalCardFieldsProvider,
  PayPalNameField,
  PayPalNumberField,
  PayPalExpiryField,
  PayPalCVVField,
  usePayPalCardFields,
  usePayPalScriptReducer,
  FUNDING,
  DISPATCH_ACTION,
} from '@paypal/react-paypal-js';
import { AlertCircle, CreditCard, Lock, RefreshCw } from 'lucide-react';

const CARD_FIELD_STYLE = {
  input: {
    'font-size': '15px',
    'font-family': 'inherit',
    color: '#2D3A29',
    padding: '10px 12px',
  },
  '.invalid': {
    color: '#B91C1C',
  },
};

/**
 * Catches asynchronous render/init errors thrown by PayPalCardFieldsProvider
 * so the checkout falls back cleanly to standard PayPalButtons instead of crashing.
 */
class CardFieldsErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Card fields could not be initialized.',
    };
  }

  componentDidCatch(error) {
    console.error('❌ [PayPal CardFields] ErrorBoundary caught initialization error:', error);
    if (typeof this.props.onFallback === 'function') {
      this.props.onFallback(error?.message || 'Card fields unavailable; switched to standard card button.');
    }
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

/**
 * Signals parent once PayPalCardFieldsProvider actually mounts its children (i.e. isEligible() === true).
 */
function CardFieldsMountedDetector({ onReady }) {
  useEffect(() => {
    onReady();
  }, [onReady]);
  return null;
}

/**
 * Submit button wired to PayPalCardFields context (with UK billing address & 3DS handling).
 */
function CardFieldsSubmitButton({
  cartTotalStr,
  shippingAddress,
  paymentProcessing,
  isPreparingOrder,
  onStartSubmit,
  onResetLoading,
  onSetError,
  onReportEvent,
}) {
  const { cardFieldsForm } = usePayPalCardFields();
  const [submitting, setSubmitting] = useState(false);
  const submitTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) clearTimeout(submitTimerRef.current);
    };
  }, []);

  const isBusy = submitting || paymentProcessing || isPreparingOrder;

  const handleCardSubmit = async () => {
    if (!cardFieldsForm) {
      const msg = 'Secure card fields are still initializing. Please wait a moment and try again.';
      console.warn('[PayPal CardFields] Submit attempted before cardFieldsForm ready.');
      onSetError(msg);
      return;
    }

    setSubmitting(true);
    onStartSubmit();

    if (submitTimerRef.current) clearTimeout(submitTimerRef.current);
    submitTimerRef.current = setTimeout(() => {
      console.error('[PayPal CardFields] Submit exceeded 30s timeout; resetting loading state.');
      setSubmitting(false);
      onResetLoading();
      const tMsg = 'Card payment timed out after 30 seconds. You have not been charged — please try again.';
      onSetError(tMsg);
      if (typeof onReportEvent === 'function') {
        onReportEvent({ status: 'TIMEOUT', paymentSource: 'card', gatewayStatus: 'CARD_30S_TIMEOUT', errorMessage: tMsg });
      }
    }, 30000);

    try {
      const submitOptions = {
        billingAddress: {
          addressLine1: shippingAddress?.shippingAddress || undefined,
          adminArea2: shippingAddress?.shippingCity || undefined,
          postalCode: shippingAddress?.shippingPostcode || undefined,
          countryCode: 'GB',
        },
      };
      console.log('[PayPal CardFields] Submitting card form with 3DS verification...');
      await cardFieldsForm.submit(submitOptions);
    } catch (err) {
      console.error('❌ [PayPal CardFields] cardFieldsForm.submit() error:', err);
      const rawMsg = err?.message || String(err || '');
      const userMsg = rawMsg.toLowerCase().includes('validation') || rawMsg.toLowerCase().includes('invalid')
        ? 'Please check your card number, expiry date, security code, and cardholder name and try again.'
        : 'We could not process your card payment. You have not been charged — please check your details and try again.';
      onSetError(userMsg);
      onResetLoading();
      if (typeof onReportEvent === 'function') {
        onReportEvent({
          status: 'FAILED',
          paymentSource: 'card',
          gatewayStatus: 'CARD_SUBMIT_ERROR',
          errorMessage: rawMsg || userMsg,
        });
      }
    } finally {
      if (submitTimerRef.current) {
        clearTimeout(submitTimerRef.current);
        submitTimerRef.current = null;
      }
      setSubmitting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCardSubmit}
      disabled={isBusy || !cardFieldsForm}
      style={{
        width: '100%',
        marginTop: '0.85rem',
        padding: '0.95rem 1.25rem',
        backgroundColor: isBusy || !cardFieldsForm ? '#9CA3AF' : '#2D3A29',
        color: '#FFFFFF',
        border: 'none',
        borderRadius: '6px',
        fontSize: '0.95rem',
        fontWeight: 700,
        letterSpacing: '0.04em',
        cursor: isBusy || !cardFieldsForm ? 'not-allowed' : 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        transition: 'background-color 0.2s ease',
      }}
    >
      <Lock size={16} />
      {isBusy ? 'Processing your payment securely...' : `Pay £${cartTotalStr} by Card`}
    </button>
  );
}

export default function PayPalCheckoutSection({
  paypalClientId,
  paypalInitialOptions,
  cartTotalStr,
  shippingAddress,
  isPreparingOrder,
  paymentProcessing,
  paymentError,
  onClearError,
  onTryAgain,
  onSetError,
  onStartSubmit,
  onResetLoading,
  createOrder,
  onApprove,
  onReportEvent,
  showToast,
}) {
  const [{ isPending, isResolved, isRejected }, dispatch] = usePayPalScriptReducer();
  const [cardFieldsActive, setCardFieldsActive] = useState(false);
  const [cardFieldsNotice, setCardFieldsNotice] = useState('');
  const [cardFieldsFallback, setCardFieldsFallback] = useState(false);
  const [sdkRetryCount, setSdkRetryCount] = useState(0);
  const cardFieldsActiveRef = useRef(false);

  // Detect if PayPalCardFieldsProvider withheld children due to !isEligible()
  useEffect(() => {
    if (!isResolved || cardFieldsFallback) {
      cardFieldsActiveRef.current = false;
      setCardFieldsActive(false);
      return;
    }
    cardFieldsActiveRef.current = false;
    setCardFieldsActive(false);
    const checkTimer = setTimeout(() => {
      if (!cardFieldsActiveRef.current) {
        console.warn('[PayPal CardFields] CardFields did not become eligible for this session; showing standard PayPal & Card buttons.');
        setCardFieldsFallback(true);
        setCardFieldsNotice('Direct card form is unavailable for this session/device. Please use the Debit or Credit Card button below.');
      }
    }, 1500);
    return () => clearTimeout(checkTimer);
  }, [isResolved, cardFieldsFallback, sdkRetryCount]);

  const handleCardFieldsReady = useCallback(() => {
    console.log('[PayPal CardFields] Provider mounted cleanly (eligible=true).');
    cardFieldsActiveRef.current = true;
    setCardFieldsActive(true);
    setCardFieldsFallback(false);
    setCardFieldsNotice('');
  }, []);

  const handleRetrySdk = useCallback(() => {
    console.log('[PayPal SDK] Retrying PayPal SDK load...');
    onResetLoading();
    onClearError();
    setCardFieldsNotice('');
    setCardFieldsActive(false);
    setCardFieldsFallback(false);
    setSdkRetryCount((c) => c + 1);
    dispatch({
      type: DISPATCH_ACTION.RESET_OPTIONS,
      value: { ...paypalInitialOptions },
    });
  }, [dispatch, onClearError, onResetLoading, paypalInitialOptions]);

  const handleCardFieldsFallback = useCallback((reason) => {
    setCardFieldsActive(false);
    setCardFieldsFallback(true);
    setCardFieldsNotice(reason || 'Direct card form is unavailable. Please use the Debit or Credit Card button below.');
    onResetLoading();
  }, [onResetLoading]);

  const handleCardApprove = useCallback(async (data, actions) => {
    console.log('[PayPal CardFields onApprove] Received approval callback:', {
      orderID: data?.orderID,
      liabilityShift: data?.liabilityShift,
    });

    // UK/EEA 3D Secure check: NO indicates 3DS challenge failed/rejected
    if (data?.liabilityShift === 'NO') {
      console.error('❌ [PayPal CardFields] 3D Secure authentication returned liabilityShift=NO');
      onResetLoading();
      const threeDsMsg = '3D Secure card verification failed. You have not been charged — please verify with your bank or try another card.';
      onSetError(threeDsMsg);
      showToast(threeDsMsg);
      if (typeof onReportEvent === 'function') {
        onReportEvent({
          paypalOrderId: data?.orderID || null,
          status: 'FAILED',
          paymentSource: 'card',
          gatewayStatus: '3DS_REJECTED',
          threeDsResult: data.liabilityShift,
          errorMessage: threeDsMsg,
        });
      }
      return;
    }

    await onApprove({ ...data, paymentSource: 'card' }, actions);
  }, [onApprove, onReportEvent, onResetLoading, onSetError, showToast]);

  const handleButtonError = useCallback((err) => {
    console.error('❌ [PayPal onError] SDK error callback:', err);
    onResetLoading();
    const msg = err?.message || String(err || '');
    if (!msg.toLowerCase().includes('closed') && !msg.toLowerCase().includes('cancel')) {
      const friendlyMsg = "We couldn't complete your payment. You have not been charged. Please try again.";
      onSetError(friendlyMsg);
      showToast(friendlyMsg);
      if (typeof onReportEvent === 'function') {
        onReportEvent({
          status: 'FAILED',
          paymentSource: !cardFieldsFallback ? 'card' : 'paypal',
          gatewayStatus: 'PAYPAL_SDK_ERROR',
          errorMessage: msg || friendlyMsg,
        });
      }
    }
  }, [cardFieldsFallback, onReportEvent, onResetLoading, onSetError, showToast]);

  const handleButtonCancel = useCallback((data) => {
    console.warn('[PayPal onCancel] Buyer cancelled checkout:', data);
    onResetLoading();
    showToast('Checkout cancelled. You have not been charged.');
    if (typeof onReportEvent === 'function') {
      onReportEvent({
        paypalOrderId: data?.orderID || null,
        status: 'CANCELLED',
        paymentSource: data?.paymentSource || (!cardFieldsFallback ? 'card' : 'paypal'),
        gatewayStatus: 'BUYER_CANCELLED',
        errorMessage: 'Customer cancelled payment before completion.',
      });
    }
  }, [cardFieldsFallback, onReportEvent, onResetLoading, showToast]);

  // Guard: Missing REACT_APP_PAYPAL_CLIENT_ID env variable
  if (!paypalClientId) {
    return (
      <div style={{ border: '2px solid #FECACA', borderRadius: '8px', padding: '1.5rem', backgroundColor: '#FEF2F2', color: '#991B1B' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, marginBottom: '0.4rem' }}>
          <AlertCircle size={18} />
          PayPal Configuration Missing
        </div>
        <p style={{ margin: 0, fontSize: '0.85rem', lineHeight: 1.5 }}>
          Payment gateway client ID is not configured (`REACT_APP_PAYPAL_CLIENT_ID`). Please contact support.
        </p>
      </div>
    );
  }

  return (
    <div style={{ border: '2px solid #C5A059', borderRadius: '8px', padding: '1.5rem', backgroundColor: '#FFFFFF', boxShadow: '0 4px 18px rgba(197, 160, 89, 0.12)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.1rem', paddingBottom: '0.75rem', borderBottom: '1px solid #F0ECE1' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" style={{ height: '22px' }} />
          <div>
            <div style={{ fontSize: '0.95rem', color: '#2D3A29', fontWeight: 700 }}>PayPal & Card Checkout</div>
            <div style={{ fontSize: '0.72rem', color: '#5C635B' }}>Fast, 3D Secure & encrypted UK checkout</div>
          </div>
        </div>
        <span style={{ fontSize: '0.7rem', backgroundColor: '#FAF6EE', border: '1px solid #C5A059', color: '#6E5535', padding: '0.2rem 0.55rem', borderRadius: '4px', fontWeight: 700 }}>
          RECOMMENDED
        </span>
      </div>

      {/* Error banner with Try Again button */}
      {paymentError && (
        <div style={{
          marginBottom: '0.9rem',
          padding: '0.85rem 1rem',
          backgroundColor: '#FEF2F2',
          border: '1px solid #FECACA',
          borderRadius: '6px',
          color: '#991B1B',
          fontSize: '0.84rem',
          lineHeight: 1.45,
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{paymentError}</span>
            </div>
            <button
              type="button"
              onClick={onClearError}
              style={{ background: 'none', border: 'none', color: '#991B1B', cursor: 'pointer', padding: 0, fontWeight: 700 }}
              aria-label="Dismiss payment error"
            >
              ×
            </button>
          </div>
          <div style={{ marginTop: '0.6rem' }}>
            <button
              type="button"
              onClick={() => {
                onTryAgain();
                if (isRejected) handleRetrySdk();
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.4rem 0.85rem',
                backgroundColor: '#991B1B',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '4px',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <RefreshCw size={13} />
              Try again
            </button>
          </div>
        </div>
      )}

      {/* SDK failed to load state */}
      {isRejected && (
        <div style={{
          marginBottom: '1rem',
          padding: '1rem',
          backgroundColor: '#FEF2F2',
          border: '1px solid #FECACA',
          borderRadius: '6px',
          color: '#991B1B',
          fontSize: '0.85rem',
          lineHeight: 1.5,
        }}>
          <div style={{ fontWeight: 700, marginBottom: '0.35rem' }}>Unable to load PayPal payment gateway</div>
          <p style={{ margin: '0 0 0.75rem 0' }}>
            Please check your internet connection or ad-blocker settings and try again. You have not been charged.
          </p>
          <button
            type="button"
            onClick={handleRetrySdk}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.55rem 1rem',
              backgroundColor: '#2D3A29',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '4px',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <RefreshCw size={14} />
            Try again
          </button>
        </div>
      )}

      {/* SDK loading state (only while initial script downloads) */}
      {isPending && (
        <div style={{ textAlign: 'center', padding: '1rem', marginBottom: '0.75rem', backgroundColor: '#FAF6EE', border: '1px solid #E5DFC5', borderRadius: '6px', color: '#6E5535', fontSize: '0.88rem', fontWeight: 500 }}>
          <div style={{ display: 'inline-block', width: '18px', height: '18px', border: '2px solid #E5DFC5', borderTopColor: '#C5A059', borderRadius: '50%', animation: 'spin 0.8s linear infinite', marginRight: '0.5rem', verticalAlign: 'middle' }}></div>
          Loading secure PayPal & Card checkout...
        </div>
      )}

      {/* Active transaction spinner (NEVER locks on SDK load; strictly reset in all paths & 30s timeout) */}
      {(paymentProcessing || isPreparingOrder) && (
        <div style={{ textAlign: 'center', padding: '0.85rem 1rem', marginBottom: '0.75rem', backgroundColor: '#FAF6EE', border: '1px solid #E5DFC5', borderRadius: '6px', color: '#6E5535', fontSize: '0.88rem', fontWeight: 500 }}>
          <div style={{ display: 'inline-block', width: '18px', height: '18px', border: '2px solid #E5DFC5', borderTopColor: '#C5A059', borderRadius: '50%', animation: 'spin 0.8s linear infinite', marginRight: '0.5rem', verticalAlign: 'middle' }}></div>
          {paymentProcessing ? 'Processing your payment securely...' : 'Preparing secure checkout...'}
        </div>
      )}

      {isResolved && (
        <>
          {/* CASE A: Direct Inline Debit / Credit Card Form FIRST (with 3D Secure) */}
          {!cardFieldsFallback ? (
            <div>
              <CardFieldsErrorBoundary onFallback={handleCardFieldsFallback}>
                <PayPalCardFieldsProvider
                  createOrder={() => createOrder({ paymentSource: 'card' })}
                  onApprove={handleCardApprove}
                  onError={handleButtonError}
                  onCancel={handleButtonCancel}
                  style={CARD_FIELD_STYLE}
                >
                  <CardFieldsMountedDetector onReady={handleCardFieldsReady} />
                  <div style={{ backgroundColor: '#FAF8F4', border: '1px solid #E5DFC5', borderRadius: '8px', padding: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.75rem', color: '#2D3A29', fontSize: '0.86rem', fontWeight: 700 }}>
                      <CreditCard size={16} color="#C5A059" />
                      <span>Enter Debit or Credit Card Details (No PayPal Login Needed)</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#5C635B', marginBottom: '0.25rem' }}>
                          Name on card
                        </label>
                        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #D6DDD3', borderRadius: '5px', minHeight: '42px' }}>
                          <PayPalNameField />
                        </div>
                      </div>

                      <div>
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#5C635B', marginBottom: '0.25rem' }}>
                          Card number
                        </label>
                        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #D6DDD3', borderRadius: '5px', minHeight: '42px' }}>
                          <PayPalNumberField />
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                        <div style={{ minWidth: 0 }}>
                          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#5C635B', marginBottom: '0.25rem' }}>
                            Expiry (MM/YY)
                          </label>
                          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #D6DDD3', borderRadius: '5px', minHeight: '42px' }}>
                            <PayPalExpiryField />
                          </div>
                        </div>

                        <div style={{ minWidth: 0 }}>
                          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#5C635B', marginBottom: '0.25rem' }}>
                            Security code
                          </label>
                          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #D6DDD3', borderRadius: '5px', minHeight: '42px' }}>
                            <PayPalCVVField />
                          </div>
                        </div>
                      </div>
                    </div>

                    <CardFieldsSubmitButton
                      cartTotalStr={cartTotalStr}
                      shippingAddress={shippingAddress}
                      paymentProcessing={paymentProcessing}
                      isPreparingOrder={isPreparingOrder}
                      onStartSubmit={onStartSubmit}
                      onResetLoading={onResetLoading}
                      onSetError={onSetError}
                      onReportEvent={onReportEvent}
                    />
                  </div>
                </PayPalCardFieldsProvider>
              </CardFieldsErrorBoundary>

              {cardFieldsActive && (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '1rem 0', color: '#8C887B', fontSize: '0.74rem', fontWeight: 600, letterSpacing: '0.06em' }}>
                    <div style={{ flex: 1, height: '1px', backgroundColor: '#E5DFC5' }} />
                    <span>OR PAY WITH PAYPAL WALLET</span>
                    <div style={{ flex: 1, height: '1px', backgroundColor: '#E5DFC5' }} />
                  </div>

                  <PayPalButtons
                    fundingSource={FUNDING.PAYPAL}
                    style={{
                      layout: 'vertical',
                      color: 'gold',
                      shape: 'rect',
                      label: 'pay',
                      height: 46,
                      tagline: false,
                    }}
                    disabled={paymentProcessing}
                    onClick={(data, actions) => {
                      onClearError();
                      console.log('[PayPal onClick] PayPal Wallet button clicked');
                      return actions.resolve();
                    }}
                    createOrder={(data, actions) => createOrder({ ...data, paymentSource: 'paypal' }, actions)}
                    onApprove={onApprove}
                    onError={handleButtonError}
                    onCancel={handleButtonCancel}
                  />
                </>
              )}
            </div>
          ) : (
            /* CASE B: Fallback to Standard PayPal Buttons (PayPal + Debit/Credit Card button) */
            <div>
              {cardFieldsNotice && (
                <div style={{
                  marginBottom: '0.85rem',
                  padding: '0.75rem 0.9rem',
                  backgroundColor: '#FFFBEB',
                  border: '1px solid #FDE68A',
                  borderRadius: '6px',
                  color: '#92400E',
                  fontSize: '0.8rem',
                  lineHeight: 1.45,
                }}>
                  {cardFieldsNotice}
                </div>
              )}

              <p style={{ margin: '0 0 1rem 0', fontSize: '0.85rem', color: '#5C635B', lineHeight: 1.5 }}>
                Click the yellow <strong>PayPal</strong> button below to sign in, or click <strong>Debit or Credit Card</strong> to pay directly with your bank card — <em>no PayPal account required</em>.
              </p>

              <div style={{ opacity: paymentProcessing ? 0.55 : 1, pointerEvents: paymentProcessing ? 'none' : 'auto' }}>
                <PayPalButtons
                  style={{
                    layout: 'vertical',
                    color: 'gold',
                    shape: 'rect',
                    label: 'pay',
                    height: 48,
                    tagline: false,
                  }}
                  onClick={(data, actions) => {
                    onClearError();
                    console.log('[PayPal onClick] Standard button clicked, fundingSource:', data?.fundingSource || 'unknown');
                    return actions.resolve();
                  }}
                  createOrder={(data, actions) => createOrder({ ...data, paymentSource: 'paypal' }, actions)}
                  onApprove={onApprove}
                  onError={handleButtonError}
                  onCancel={handleButtonCancel}
                />
              </div>
            </div>
          )}
        </>
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginTop: '1.15rem', color: '#8C887B', fontSize: '0.75rem', flexWrap: 'wrap' }}>
        <span>🔒 256-Bit SSL Encrypted</span>
        <span>•</span>
        <span>✓ Official UK PayPal Partner</span>
        <span>•</span>
        <span>✓ 3D Secure Protected</span>
      </div>
    </div>
  );
}
