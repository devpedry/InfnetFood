import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function sendLocalOrderNotification(orderId) {
  try {
    if (Platform.OS === 'web') { //n aparece igual no celular
      return false;
    }

    let permission = await Notifications.getPermissionsAsync();

    if (permission.status !== 'granted') {
      permission = await Notifications.requestPermissionsAsync();
    }

    if (permission.status !== 'granted') {
      return false;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Pedido confirmado',
        body: `Seu pedido ${orderId} foi enviado para a cozinha.`,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 2,
      },
    });

    return true;
  } catch (error) {
    return false;
  }
}