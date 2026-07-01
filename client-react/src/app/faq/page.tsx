import React from 'react';
import FAQ from '@/features/faq/faq';
import FaqSwiper from '@/features/faq/FaqSwiper';
import FaqCTA from '@/features/faq/FaqCTA';

const FAQPage = () => {
  return (
    <>
      <FaqSwiper />
      <FAQ />
      <FaqCTA />
    </>
  );
};

export default FAQPage;
