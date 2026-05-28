import {
  createContext,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { api } from "./api-client";
import type { Event } from "../types/api";

interface WebSocketContextType {
  isConnected: boolean;
  eventData: Record<string, any>;
  send: (payload: object) => void;
}

export const WebSocketContext =
  createContext<WebSocketContextType | undefined>(undefined);

export const WebSocketProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [isConnected, setIsConnected] = useState(false);

  const [eventData, setEventData] = useState<Record<string, any>>({});

  const ws = useRef<WebSocket | null>(null);
  const pendingMessages = useRef<string[]>([]);

  useEffect(() => {
    const connect = async () => {
      const response = await api.post("/api/auth/ws-token");
      const token = response.data.token;

      const socket = new WebSocket(
        `ws://localhost:8080/ws/admin?token=${token}`
      );

      socket.onopen = () => {
        setIsConnected(true);
        pendingMessages.current.forEach((msg) =>
          socket.send(msg)
        );
        pendingMessages.current = [];
      };

      socket.onclose = () => {
        setIsConnected(false);
      };

      socket.onmessage = (event) => {
        const message = JSON.parse(event.data);
        const { event: eventType, data } = message;

        setEventData((prev) => ({
          ...prev,
          [eventType]: data,
        }));
      };

      ws.current = socket;
    };

    connect();

    return () => {
      ws.current?.close();
    };
  }, []);

  const send = useCallback((payload: object) => {
    const msg = JSON.stringify(payload);

    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(msg);
    } else {
      pendingMessages.current.push(msg);
    }
  }, []);

  return (
    <WebSocketContext.Provider
      value={{ isConnected, eventData, send }}
    >
      {children}
    </WebSocketContext.Provider>
  );
};