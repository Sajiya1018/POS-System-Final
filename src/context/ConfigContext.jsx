import React, { createContext, useState, useContext, useEffect } from 'react';

const ConfigContext = createContext({});

// API URL (Frontend එකේ තියෙන Localhost or Live URL)
const API_URL = import.meta.env.VITE_APP_API_URL || 'http://localhost:5000';

// Provider Component එක
export const ConfigProvider = ({ children }) => {
  const [storeConfig, setStoreConfig] = useState(null);
  const [configIsLoading, setConfigIsLoading] = useState(true);

  // 1. App එක load වෙද්දී Database එකෙන් Store Configuration එක ගන්නවා
  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const response = await fetch(`${API_URL}/api/store`);
        const contentType = response.headers.get('content-type') || '';

        if (!response.ok) {
          console.error('Config fetch failed, status:', response.status, response.statusText);
          // fallback to empty config to avoid downstream crashes
          setStoreConfig({ name: 'pos-system' });
        } else if (!contentType.includes('application/json')) {
          // backend returned HTML (server error or not running) — avoid parsing as JSON
          console.error('Failed to fetch store configuration: response is not JSON', contentType);
          setStoreConfig({ name: 'pos-system' });
        } else {
          const data = await response.json();
          setStoreConfig(data);
        }
      } catch (error) {
        console.error("Failed to fetch store configuration:", error);
      } finally {
        setConfigIsLoading(false);
      }
    };
    fetchConfig();
  }, []); // Run only once

  // 2. Global State එක update කරන function එක
  const updateConfig = (newConfig) => {
    setStoreConfig(newConfig);
  };

  const value = {
    config: storeConfig,
    configIsLoading,
    updateConfig, // Settings page එකට update කරන්න මේක අවශ්‍යයි
  };

  return <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>;
};

// Custom Hook එක
export const useConfig = () => {
  return useContext(ConfigContext);
};