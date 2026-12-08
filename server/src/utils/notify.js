import Notification from '../models/Notification.js';
export default async function notify(userId, message, link = '') {
  if (userId) await Notification.create({ userId, message, link });
}
