package com.project.ecommerce.backend.service;

import com.project.ecommerce.backend.exception.EmailFailureException;
import com.project.ecommerce.backend.model.LocalUser;
import com.project.ecommerce.backend.model.VerificationToken;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Value("${email.from}")
    private String fromAddress;

    @Value("${app.frontend.url}")
    private String url;

    private JavaMailSender sender;

    public EmailService(JavaMailSender sender) {
        this.sender = sender;
    }

    private SimpleMailMessage makeMailMessage() {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromAddress);
        return message;
    }

    public void sendVerificationEmail(VerificationToken verificationToken) throws EmailFailureException {
        SimpleMailMessage message = makeMailMessage();
        message.setTo(verificationToken.getUser().getEmail());
        message.setSubject("Verify your email to activate the account");
        message.setText("Please follow the link below to verify your email and activate your account\n"
                + url + "/workspace/ecommerce-frontend/verify.html?token=" + verificationToken.getToken());

        try {
            sender.send(message);
        } catch (MailException e) {
            throw new EmailFailureException();
        }
    }

    public void sendResetPasswordEmail(LocalUser user, String token) throws EmailFailureException {
        SimpleMailMessage message = makeMailMessage();
        message.setTo(user.getEmail());
        message.setSubject("Reset Password Link.");
        message.setText("You requested a password reset on our website, There is the link to reset your password below\n"
                + url + "/auth/reset?token=" + token);

        try {
            sender.send(message);
        } catch (MailException e) {
            throw new EmailFailureException();
        }
    }

}
