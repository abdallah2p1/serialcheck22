import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

// Configuration - extracted from actual product package
const VALID_SERIAL_NUMBERS = [
  "4018170098266", // Full barcode: "4 01817 00982 6" without spaces
  "018170098266",  // Shorter format: "01817 00982 6" without spaces
]; 

const PRODUCT_INFO = {
  name: "IMAM PURE SHILAJIT",
  brand: "Imam Pure", 
  size: "50ml (1.75 Oz)",
  origin: "Made in Jordan",
  type: "%100 Pure Imam Shilajit Extract (Himalayas)"
};

const ProductChecker = () => {
  const [serialNumber, setSerialNumber] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('');
  const [isChecking, setIsChecking] = useState(false);

  const handleCheck = async () => {
    if (!serialNumber.trim()) {
      setMessage('Please enter a serial number');
      setMessageType('error');
      return;
    }

    setIsChecking(true);
    
    // Simulate checking delay for better UX
    setTimeout(() => {
      // Normalize input - remove ALL spaces, dashes, and convert to uppercase
      const normalizedInput = serialNumber.replace(/[\s\-]+/g, '').toUpperCase();
      
      console.log('Input:', serialNumber);
      console.log('Normalized:', normalizedInput);
      console.log('Valid numbers:', VALID_SERIAL_NUMBERS);
      
      // Check against all valid formats
      const isOriginal = VALID_SERIAL_NUMBERS.some(validNumber => {
        const normalizedValid = validNumber.replace(/[\s\-]+/g, '').toUpperCase();
        console.log('Comparing:', normalizedInput, 'with', normalizedValid);
        return normalizedInput === normalizedValid;
      });
      
      if (isOriginal) {
        setMessage('✅ Original Product');
        setMessageType('success');
      } else {
        setMessage('❌ Not Original');
        setMessageType('error');
      }
      
      setIsChecking(false);
    }, 800);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSerialNumber(e.target.value);
    // Clear message when user starts typing
    if (message) {
      setMessage('');
      setMessageType('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCheck();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-muted/50 flex items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto">
        <Card className="p-8 shadow-[var(--shadow-elegant)] border-border/50 bg-card/80 backdrop-blur-sm">
          {/* Product Image */}
          <div className="text-center mb-8">
            <div className="relative w-64 h-64 mx-auto mb-6 rounded-2xl overflow-hidden shadow-[var(--shadow-soft)] bg-gradient-to-br from-muted/50 to-secondary/30">
              <img 
                src="/products/new-shilajit-product.png"
                alt="Imam Pure Shilajit Package"
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            {/* Product Info */}
            <div className="text-center mb-4">
              <h2 className="text-lg font-semibold text-foreground mb-1">{PRODUCT_INFO.name}</h2>
              <p className="text-sm text-muted-foreground">{PRODUCT_INFO.type}</p>
              <p className="text-xs text-muted-foreground mt-1">{PRODUCT_INFO.size} • {PRODUCT_INFO.origin}</p>
            </div>
          </div>

          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-foreground mb-2 tracking-tight">
              Product Authenticity Verification
            </h1>
            <p className="text-muted-foreground text-sm">
              Verify your {PRODUCT_INFO.brand} product authenticity
            </p>
          </div>

          {/* Form */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="serial" className="text-sm font-medium text-foreground block">
                Serial Number
              </label>
              <Input
                id="serial"
                type="text"
                placeholder="Enter barcode (e.g., 4 01817 00982 6 or 018170098266)"
                value={serialNumber}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                className="w-full transition-all duration-200 focus:ring-2 focus:ring-primary/20 focus:border-primary bg-background/50"
                disabled={isChecking}
              />
            </div>

            <Button 
              onClick={handleCheck}
              disabled={isChecking}
              className="w-full bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-medium py-3 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-[var(--shadow-soft)]"
            >
              {isChecking ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                  Checking...
                </div>
              ) : (
                'Check Authenticity'
              )}
            </Button>

            {/* Message Display */}
            {message && (
              <div 
                className={`
                  p-4 rounded-lg text-center font-medium transition-all duration-300 transform
                  ${messageType === 'success' 
                    ? 'bg-success/10 text-success border border-success/20' 
                    : 'bg-destructive/10 text-destructive border border-destructive/20'
                  }
                  animate-in slide-in-from-top-2 fade-in-0
                `}
              >
                {message}
                {messageType === 'success' && (
                  <div className="mt-2 text-sm text-success/80">
                    Authentic {PRODUCT_INFO.name} verified!
                  </div>
                )}
                {messageType === 'error' && serialNumber.trim() && (
                  <div className="mt-2 text-sm text-destructive/80">
                    This product may be counterfeit. Contact support if you believe this is an error.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer Info */}
          <div className="mt-8 pt-6 border-t border-border/50 text-center">
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground font-medium">Test with these formats:</p>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">
                  <span className="font-mono bg-muted px-2 py-1 rounded text-foreground">4 01817 00982 6</span> (with spaces)
                </p>
                <p className="text-xs text-muted-foreground">
                  <span className="font-mono bg-muted px-2 py-1 rounded text-foreground">4018170098266</span> (no spaces)
                </p>
                <p className="text-xs text-muted-foreground">
                  <span className="font-mono bg-muted px-2 py-1 rounded text-foreground">01817 00982 6</span> (shorter with spaces)
                </p>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Scan the barcode on your {PRODUCT_INFO.name} package
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ProductChecker;