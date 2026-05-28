import { useContext, useEffect } from "react";
import { WebSocketContext } from "../lib/ws-provider";
import type { Event } from "../types/api";

export const useWsEvent = (event: Event) => {
  const context = useContext(WebSocketContext);

  if (!context) {
    throw new Error(
      "useWsEvent must be used within WebSocketProvider"
    );
  }

  const { isConnected, eventData, send } = context;

  useEffect(() => {
    if (!isConnected) return;

    send({ action: "subscribe", event });

    return () => {
      send({ action: "unsubscribe", event });
    };
  }, [isConnected, event, send]);

  return {
    data: eventData[event],
    isConnected,
  };
};