"use client";

import { Provider } from "react-redux";
import { ReactNode } from "react";
import { store } from "@/store";

// import { PersistGate } from "redux-persist/integration/react";

const ReduxProvider = ({ children }: { children: ReactNode }) => {
  return (
    <Provider store={store}>
      {/* <PersistGate loading={null} persistor={persistor}>
        {children}
      </PersistGate> */}
      {children}

    </Provider>

  );
};

export default ReduxProvider;
