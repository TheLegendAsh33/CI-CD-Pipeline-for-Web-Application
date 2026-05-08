import { startTransition, useEffect, useState } from "react";

import { fetchStatus, type ServiceStatus } from "../lib/api";

type StatusState = {
  data: ServiceStatus | null;
  error: string | null;
  isLoading: boolean;
};

const initialState: StatusState = {
  data: null,
  error: null,
  isLoading: true
};

export function useStatus(refreshKey: number): StatusState {
  const [state, setState] = useState<StatusState>(initialState);

  useEffect(() => {
    let isActive = true;

    setState((currentState) => ({
      ...currentState,
      isLoading: true,
      error: null
    }));

    fetchStatus()
      .then((data) => {
        if (!isActive) {
          return;
        }

        startTransition(() => {
          setState({
            data,
            error: null,
            isLoading: false
          });
        });
      })
      .catch((error: Error) => {
        if (!isActive) {
          return;
        }

        startTransition(() => {
          setState({
            data: null,
            error: error.message,
            isLoading: false
          });
        });
      });

    return () => {
      isActive = false;
    };
  }, [refreshKey]);

  return state;
}

