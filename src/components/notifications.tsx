import { notifications } from '@mantine/notifications';

export const showNotification = (title: string, message: string, color: string = 'blue') => {
    notifications.show({
        title,
        message,
        color,
        position: 'top-right',
    });
}