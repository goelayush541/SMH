const User = require('../models/User');

class NotificationService {
  constructor() {
    this.providers = {
      email: this.sendEmailNotification,
      push: this.sendPushNotification,
      sms: this.sendSMSNotification
    };
  }

  async sendEmailNotification(user, message, subject) {
    // Implementation for sending email
    console.log(`Sending email to ${user.email}: ${subject} - ${message}`);
    // In production, integrate with email service like SendGrid, Mailgun, etc.
    return true;
  }

  async sendPushNotification(user, message) {
    // Implementation for push notifications
    console.log(`Sending push notification to ${user.name}: ${message}`);
    // In production, integrate with push notification service
    return true;
  }

  async sendSMSNotification(user, message) {
    // Implementation for SMS
    console.log(`Sending SMS to ${user.phone}: ${message}`);
    // In production, integrate with SMS service like Twilio
    return true;
  }

  async notifyUsers(alert, severity = 'medium') {
    try {
      // Get users who should be notified based on preferences
      const users = await User.find({
        'preferences.alerts': true,
        isActive: true
      });

      const message = this.formatAlertMessage(alert, severity);
      const subject = `Investor Shield Alert: ${severity.toUpperCase()} - ${alert.type}`;

      for (const user of users) {
        // Send based on user preferences
        if (user.preferences.alerts.email) {
          await this.sendEmailNotification(user, message, subject);
        }
        
        if (user.preferences.alerts.push) {
          await this.pushNotification(user, message);
        }
      }

      return true;
    } catch (error) {
      console.error('Notification error:', error);
      return false;
    }
  }

  formatAlertMessage(alert, severity) {
    return `
ALERT: ${severity.toUpperCase()}
Type: ${alert.type}
Message: ${alert.message}
Timestamp: ${new Date(alert.timestamp).toLocaleString()}
Source: ${alert.source}

Please review this alert in the Investor Shield dashboard.
    `.trim();
  }
}

module.exports = new NotificationService();