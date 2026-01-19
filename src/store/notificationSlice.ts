import { StateCreator } from "zustand";
import { FavoriteSliceType } from "./favoriteSlice";

type Notification = {
    text: string;
    error: boolean;
    show: boolean;
};

export type NotificationSliceType = {
    notification: Notification;
    showNotification: (payload: Pick<Notification, "text" | "error">) => void;
    hiddenNotificacion: () => void;
};

export const createNotificationSlice: StateCreator<
    NotificationSliceType & FavoriteSliceType,
    [],
    [],
    NotificationSliceType
> = (set, get) => ({
    notification: {
        text: "",
        error: false,
        show: false,
    },
    showNotification: (payload) => {
        set({
            notification: {
                text: payload.text,
                error: payload.error,
                show: true,
            },
        });

        setTimeout(() => {
            get().hiddenNotificacion()
        },5000)
    },
    hiddenNotificacion: () => {
        set({
            notification: {
                text: "",
                error: false,
                show: false,
            },
        });
    },
});
