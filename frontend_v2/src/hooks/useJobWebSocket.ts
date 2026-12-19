import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { Job } from "@/types/job.types";

export type WebSocketStatus =
  | "CONNECTING"
  | "CONNECTED"
  | "DISCONNECTED"
  | "RECONNECTING";

export const useJobWebSocket = () => {
  const queryClient = useQueryClient();

  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reconnectAttemptRef = useRef(0);

  const [status, setStatus] = useState<WebSocketStatus>("CONNECTING");

  useEffect(() => {
    let isUnmounted = false;

    const connect = () => {
      if (isUnmounted) {
        return;
      }

      setStatus(
        reconnectAttemptRef.current > 0 ? "RECONNECTING" : "CONNECTING",
      );

      const ws = new WebSocket(import.meta.env.VITE_WS_URL);

      wsRef.current = ws;

      ws.onopen = () => {
        console.log("WebSocket connected");

        reconnectAttemptRef.current = 0;

        setStatus("CONNECTED");
      };

      ws.onmessage = (event) => {
        // console.log(event);
        try {
          const message = JSON.parse(event.data);
          if (message.type === "JOB_CREATED") {
            const newJob = message.payload;
            queryClient.setQueriesData(
              { queryKey: ["jobs"] },
              (oldData: any) => {
                if (!oldData) return oldData;

                return {
                  ...oldData,
                  rows: [...oldData.rows, newJob],
                };
              },
            );
          }
          if (message.type === "JOB_STATUS_CHANGE") {
            const { jobId, status: jobStatus, attempts } = message.payload;

            queryClient.setQueriesData(
              { queryKey: ["jobs"] },
              (oldData: any) => {
                if (!oldData) {
                  return oldData;
                }

                return {
                  ...oldData,

                  rows: oldData.rows.map((job: Job) =>
                    job.id === jobId
                      ? {
                          ...job,
                          status: jobStatus,
                          attempts: attempts,
                        }
                      : job,
                  ),
                };
              },
            );
            queryClient.setQueriesData(
              { queryKey: ["job", { id: jobId }] },
              (oldData: any) => {
                if (!oldData) return oldData;

                return {
                  ...oldData,

                  status: jobStatus,
                  attempts: attempts,
                };
              },
            );
          }
          if (message.type === "JOB_EVENT_CREATED") {
            const newEvent = message.payload;
            queryClient.setQueriesData(
              { queryKey: ["job", { id: newEvent.jobId }] },
              (oldData: any) => {
                console.log(oldData, "here");
                if (!oldData) {
                  return oldData;
                }

                return {
                  ...oldData,
                  events: [...(oldData.events ?? []), newEvent],
                };
              },
            );
          }
        } catch (error) {
          console.error("Invalid WebSocket message:", error);
        }
      };

      ws.onerror = (error) => {
        console.error("WebSocket error:", error);
      };

      ws.onclose = () => {
        if (isUnmounted) {
          return;
        }

        console.log("WebSocket disconnected");

        setStatus("DISCONNECTED");

        reconnectAttemptRef.current += 1;

        const delay = Math.min(
          1000 * 2 ** (reconnectAttemptRef.current - 1),
          30000,
        );

        console.log(`Reconnecting in ${delay}ms`);

        reconnectTimerRef.current = setTimeout(connect, delay);
      };
    };

    connect();

    return () => {
      isUnmounted = true;

      if (reconnectTimerRef.current) {
        clearTimeout(reconnectTimerRef.current);
      }

      wsRef.current?.close();
    };
  }, [queryClient]);

  return {
    status,
  };
};
