import React from 'react';
import GlobalCTA from '@/components/common/GlobalCTA';

const FaqCTA = () => {
  return (
    <GlobalCTA
      title="Still have"
      highlightText="questions?"
      description="Our support team is ready to help you with any additional questions you might have about the platform. We are here to assist you 24/7."
      buttonText="Contact Support"
      buttonLink="/contact"
    />
  );
};

export default FaqCTA;
