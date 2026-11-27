import React, { useMemo, useState } from 'react';
import {
  products,
  semarangDeliverySlots,
  semarangDistricts,
} from './data/mockData';
import HomeScreen from './components/HomeScreen';
import FinderScreen from './components/FinderScreen';
import RecommendationScreen from './components/RecommendationScreen';
import DetailScreen from './components/DetailScreen';
import CheckoutScreen from './components/CheckoutScreen';
import TrackingScreen from './components/TrackingScreen';

export default function App() {
  const [activeScreen, setActiveScreen] = useState('screen-home');
  const [quizAnswers, setQuizAnswers] = useState({
    category: '',
    priority: '',
    budgetTier: '',
  });

  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [selectedColor, setSelectedColor] = useState(products[0].colors[0]);
  const [selectedStorage, setSelectedStorage] = useState(
    products[0].storageOptions[0].label
  );

  const [selectedDistrict, setSelectedDistrict] = useState(semarangDistricts[0]);
  const [selectedSlot, setSelectedSlot] = useState(semarangDeliverySlots[0]);
  const [paymentMethod, setPaymentMethod] = useState('QRIS');
  const [activeOrder, setActiveOrder] = useState(null);

  const recommendations = useMemo(() => {
    const scored = products.map((p) => {
      let score = 82;
      if (p.category === quizAnswers.category) score += 7;
      if (p.priority === quizAnswers.priority) score += 6;
      if (p.budgetTier === quizAnswers.budgetTier) score += 4;
      return {
        ...p,
        computedMatchScore: Math.min(score, 99),
      };
    });

    return scored
      .sort((a, b) => b.computedMatchScore - a.computedMatchScore)
      .slice(0, 3);
  }, [quizAnswers]);

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setSelectedColor(product.colors[0]);
    setSelectedStorage(product.storageOptions[0].label);
    setActiveScreen('screen-detail');
  };

  const handleConfirmOrder = () => {
    const storageObj =
      selectedProduct.storageOptions.find((s) => s.label === selectedStorage) ||
      selectedProduct.storageOptions[0];
    setActiveOrder({
      orderId: `KOVA-${Math.floor(1000 + Math.random() * 9000)}`,
      product: selectedProduct,
      color: selectedColor,
      storage: selectedStorage,
      totalPrice: selectedProduct.basePrice + storageObj.priceDelta,
      district: selectedDistrict,
      slot: selectedSlot,
      paymentMethod,
    });
    setActiveScreen('screen-tracking');
  };

  return (
    <div className="max-w-[393px] mx-auto min-h-screen bg-white text-[#18181B] shadow-xl">
      {activeScreen === 'screen-home' && (
        <HomeScreen
          products={products}
          onStartFinder={() => setActiveScreen('screen-finder')}
          onSelectProduct={handleSelectProduct}
          onNavigate={setActiveScreen}
          hasActiveOrder={Boolean(activeOrder)}
        />
      )}

      {activeScreen === 'screen-finder' && (
        <FinderScreen
          answers={quizAnswers}
          onUpdateAnswer={(key, value) =>
            setQuizAnswers((prev) => ({ ...prev, [key]: value }))
          }
          onBack={() => setActiveScreen('screen-home')}
          onComplete={() => setActiveScreen('screen-recommendation')}
        />
      )}

      {activeScreen === 'screen-recommendation' && (
        <RecommendationScreen
          recommendations={recommendations}
          onSelectProduct={handleSelectProduct}
          onRetakeQuiz={() => setActiveScreen('screen-finder')}
          onBack={() => setActiveScreen('screen-finder')}
        />
      )}

      {activeScreen === 'screen-detail' && (
        <DetailScreen
          product={selectedProduct}
          selectedColor={selectedColor}
          selectedStorage={selectedStorage}
          onSelectColor={setSelectedColor}
          onSelectStorage={setSelectedStorage}
          onBack={() => setActiveScreen('screen-recommendation')}
          onProceedToCheckout={() => setActiveScreen('screen-checkout')}
        />
      )}

      {activeScreen === 'screen-checkout' && (
        <CheckoutScreen
          product={selectedProduct}
          selectedColor={selectedColor}
          selectedStorage={selectedStorage}
          selectedDistrict={selectedDistrict}
          selectedSlot={selectedSlot}
          paymentMethod={paymentMethod}
          onSelectDistrict={setSelectedDistrict}
          onSelectSlot={setSelectedSlot}
          onSelectPayment={setPaymentMethod}
          onBack={() => setActiveScreen('screen-detail')}
          onConfirmOrder={handleConfirmOrder}
        />
      )}

      {activeScreen === 'screen-tracking' && (
        <TrackingScreen
          order={activeOrder}
          onChangeSlot={(newSlot) => {
            setSelectedSlot(newSlot);
            setActiveOrder((prev) => (prev ? { ...prev, slot: newSlot } : prev));
          }}
          onBackHome={() => setActiveScreen('screen-home')}
          onNavigate={setActiveScreen}
        />
      )}
    </div>
  );
}
