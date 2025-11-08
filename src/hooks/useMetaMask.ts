import { useState, useEffect } from 'react';
import { BrowserProvider, JsonRpcSigner } from 'ethers';

interface MetaMaskState {
  account: string | null;
  signer: JsonRpcSigner | null;
  provider: BrowserProvider | null;
  isConnected: boolean;
  chainId: number | null;
  balance: string | null;
}

export function useMetaMask() {
  const [state, setState] = useState<MetaMaskState>({
    account: null,
    signer: null,
    provider: null,
    isConnected: false,
    chainId: null,
    balance: null,
  });

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Check if MetaMask is installed
  const isMetaMaskInstalled = () => {
    return typeof window !== 'undefined' && typeof window.ethereum !== 'undefined';
  };

  // Connect to MetaMask
  const connect = async () => {
    if (!isMetaMaskInstalled()) {
      setError('MetaMask is not installed. Please install MetaMask to continue.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const provider = new BrowserProvider(window.ethereum);
      
      // Request account access
      await provider.send('eth_requestAccounts', []);
      
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const network = await provider.getNetwork();
      const balance = await provider.getBalance(address);
      
      setState({
        account: address,
        signer,
        provider,
        isConnected: true,
        chainId: Number(network.chainId),
        balance: (Number(balance) / 1e18).toFixed(4),
      });
    } catch (err: any) {
      setError(err.message || 'Failed to connect to MetaMask');
      console.error('MetaMask connection error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Disconnect from MetaMask
  const disconnect = () => {
    setState({
      account: null,
      signer: null,
      provider: null,
      isConnected: false,
      chainId: null,
      balance: null,
    });
    setError(null);
  };

  // Check connection status on mount
  useEffect(() => {
    const checkConnection = async () => {
      if (!isMetaMaskInstalled()) return;

      try {
        const provider = new BrowserProvider(window.ethereum);
        const accounts = await provider.listAccounts();
        
        if (accounts.length > 0) {
          const signer = await provider.getSigner();
          const address = await signer.getAddress();
          const network = await provider.getNetwork();
          const balance = await provider.getBalance(address);
          
          setState({
            account: address,
            signer,
            provider,
            isConnected: true,
            chainId: Number(network.chainId),
            balance: (Number(balance) / 1e18).toFixed(4),
          });
        }
      } catch (err) {
        console.error('Error checking MetaMask connection:', err);
      }
    };

    checkConnection();

    // Listen for account changes
    if (isMetaMaskInstalled() && window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnect();
        } else {
          checkConnection();
        }
      };

      const handleChainChanged = () => {
        checkConnection();
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        window.ethereum?.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum?.removeListener('chainChanged', handleChainChanged);
      };
    }
  }, []);

  return {
    ...state,
    error,
    isLoading,
    connect,
    disconnect,
    isMetaMaskInstalled: isMetaMaskInstalled(),
  };
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    ethereum?: any;
  }
}

