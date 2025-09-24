import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Lock, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseTitle: string;
  coursePrice: string;
  originalPrice: string;
  onPaymentSuccess: () => void;
}

const PaymentModal = ({ 
  isOpen, 
  onClose, 
  courseTitle, 
  coursePrice, 
  originalPrice,
  onPaymentSuccess 
}: PaymentModalProps) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'details' | 'processing' | 'success'>('details');
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    email: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    billingAddress: '',
    city: '',
    zipCode: '',
    country: 'United States'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    setPaymentStep('processing');

    // Simulate payment processing
    setTimeout(() => {
      setPaymentStep('success');
      setIsProcessing(false);
      
      // Store enrollment in localStorage
      const enrollments = JSON.parse(localStorage.getItem('courseEnrollments') || '[]');
      const newEnrollment = {
        courseId: '1', // This would be dynamic in real implementation
        courseTitle,
        enrollmentDate: new Date().toISOString(),
        paymentAmount: coursePrice,
        status: 'active'
      };
      enrollments.push(newEnrollment);
      localStorage.setItem('courseEnrollments', JSON.stringify(enrollments));

      toast({
        title: "Payment Successful!",
        description: `You're now enrolled in ${courseTitle}`,
      });

      setTimeout(() => {
        onPaymentSuccess();
        onClose();
        setPaymentStep('details');
      }, 2000);
    }, 3000);
  };

  const renderPaymentDetails = () => (
    <div className="space-y-6">
      {/* Course Summary */}
      <div className="bg-muted/30 rounded-lg p-4">
        <h3 className="font-semibold mb-2">{courseTitle}</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-primary">{coursePrice}</span>
            <span className="text-sm text-muted-foreground line-through">{originalPrice}</span>
            <Badge variant="destructive" className="text-xs">33% OFF</Badge>
          </div>
        </div>
      </div>

      {/* Payment Form */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <CreditCard className="h-5 w-5 text-primary" />
          <h3 className="font-semibold">Payment Information</h3>
          <Lock className="h-4 w-4 text-muted-foreground" />
        </div>

        <div className="space-y-3">
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div>
            <Label htmlFor="cardholderName">Cardholder Name</Label>
            <Input
              id="cardholderName"
              name="cardholderName"
              placeholder="John Doe"
              value={formData.cardholderName}
              onChange={handleInputChange}
              required
            />
          </div>

          <div>
            <Label htmlFor="cardNumber">Card Number</Label>
            <Input
              id="cardNumber"
              name="cardNumber"
              placeholder="1234 5678 9012 3456"
              value={formData.cardNumber}
              onChange={handleInputChange}
              maxLength={19}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="expiryDate">Expiry Date</Label>
              <Input
                id="expiryDate"
                name="expiryDate"
                placeholder="MM/YY"
                value={formData.expiryDate}
                onChange={handleInputChange}
                maxLength={5}
                required
              />
            </div>
            <div>
              <Label htmlFor="cvv">CVV</Label>
              <Input
                id="cvv"
                name="cvv"
                placeholder="123"
                value={formData.cvv}
                onChange={handleInputChange}
                maxLength={3}
                required
              />
            </div>
          </div>
        </div>

        <Separator />

        <div className="space-y-3">
          <h4 className="font-medium">Billing Address</h4>
          <div>
            <Label htmlFor="billingAddress">Address</Label>
            <Input
              id="billingAddress"
              name="billingAddress"
              placeholder="123 Main Street"
              value={formData.billingAddress}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                name="city"
                placeholder="New York"
                value={formData.city}
                onChange={handleInputChange}
                required
              />
            </div>
            <div>
              <Label htmlFor="zipCode">ZIP Code</Label>
              <Input
                id="zipCode"
                name="zipCode"
                placeholder="10001"
                value={formData.zipCode}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <Button variant="outline" onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button 
          onClick={handlePayment} 
          disabled={isProcessing}
          className="flex-1"
        >
          Complete Payment {coursePrice}
        </Button>
      </div>
    </div>
  );

  const renderProcessing = () => (
    <div className="text-center py-8">
      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <h3 className="text-xl font-semibold mb-2">Processing Payment</h3>
      <p className="text-muted-foreground">Please wait while we securely process your payment...</p>
    </div>
  );

  const renderSuccess = () => (
    <div className="text-center py-8">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <CheckCircle className="h-8 w-8 text-green-600" />
      </div>
      <h3 className="text-xl font-semibold mb-2">Payment Successful!</h3>
      <p className="text-muted-foreground mb-4">
        Welcome to {courseTitle}! You now have lifetime access to all course materials.
      </p>
      <div className="bg-muted/30 rounded-lg p-4 text-sm">
        <p>✓ Course access granted</p>
        <p>✓ Confirmation email sent</p>
        <p>✓ Certificate available upon completion</p>
      </div>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {paymentStep === 'details' && 'Complete Your Enrollment'}
            {paymentStep === 'processing' && 'Processing Payment'}
            {paymentStep === 'success' && 'Enrollment Complete'}
          </DialogTitle>
          <DialogDescription>
            {paymentStep === 'details' && 'Secure payment powered by industry-standard encryption'}
            {paymentStep === 'processing' && 'Your payment is being processed securely'}
            {paymentStep === 'success' && 'You can now access your course materials'}
          </DialogDescription>
        </DialogHeader>

        {paymentStep === 'details' && renderPaymentDetails()}
        {paymentStep === 'processing' && renderProcessing()}
        {paymentStep === 'success' && renderSuccess()}
      </DialogContent>
    </Dialog>
  );
};

export default PaymentModal;