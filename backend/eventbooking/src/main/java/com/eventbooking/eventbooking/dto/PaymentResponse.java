
package com.eventbooking.eventbooking.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class PaymentResponse {

    private Long paymentId;
    private Long bookingId;
    private BigDecimal amount;
    private String paymentStatus;
    private String transactionReference;
    private LocalDateTime paymentDate;
    private String message;

    public PaymentResponse(
            Long paymentId,
            Long bookingId,
            BigDecimal amount,
            String paymentStatus,
            String transactionReference,
            LocalDateTime paymentDate,
            String message) {

        this.paymentId = paymentId;
        this.bookingId = bookingId;
        this.amount = amount;
        this.paymentStatus = paymentStatus;
        this.transactionReference = transactionReference;
        this.paymentDate = paymentDate;
        this.message = message;
    }

    public Long getPaymentId() {
        return paymentId;
    }

    public Long getBookingId() {
        return bookingId;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public String getPaymentStatus() {
        return paymentStatus;
    }

    public String getTransactionReference() {
        return transactionReference;
    }

    public LocalDateTime getPaymentDate() {
        return paymentDate;
    }

    public String getMessage() {
        return message;
    }
}
