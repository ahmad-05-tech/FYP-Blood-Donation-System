'use client';
import React, { useState, useMemo } from 'react';
import Hero from '@/features/donor/Hero';
import SearchBar from '@/features/donor/SearchBar';
import DonorCard from '@/features/donor/DonorCard';
import { Donor } from '@/features/donor/types';
import HowItWorksPage from '@/features/about/HowItWorksPage';
import CallToAction from '@/features/donor/CallToAction';
import { FaChevronDown } from 'react-icons/fa6';
import { useGetAllDonorsQuery } from '@/store/features/donor/donorApi';

const ITEMS_PER_PAGE = 4;

const BecomeDonorPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [bloodGroupFilter, setBloodGroupFilter] = useState('');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const { data: apiDonors = [], isLoading } = useGetAllDonorsQuery();

  const donorData: Donor[] = useMemo(
    () =>
      apiDonors.map((d) => ({
        _id: d._id,
        name: d.name,
        type: d.donationType,
        bloodGroup: d.bloodGroup,
        rating: d.rating,
        status: d.status,
        location: d.address,
        city: d.city,
        phone: d.phone,
        email: d.email,
        image: d.image,
        serviceFee: d.serviceFee,
      })),
    [apiDonors],
  );

  const filteredDonors: Donor[] = useMemo(() => {
    return donorData.filter((donor) => {
      const matchesQuery =
        donor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        donor.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        donor.city.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBloodGroup = bloodGroupFilter ? donor.bloodGroup === bloodGroupFilter : true;
      return matchesQuery && matchesBloodGroup;
    });
  }, [donorData, searchQuery, bloodGroupFilter]);

  const visibleDonors = filteredDonors.slice(0, visibleCount);
  const hasMore = visibleCount < filteredDonors.length;

  const handleViewMore = () => {
    setVisibleCount(prev => prev + ITEMS_PER_PAGE);
  };

  return (
    <>
    <div>
      <Hero
        title="Find a Donor"
        subtitle="Search and connect with verified donors in your area."
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <SearchBar 
          query={searchQuery} 
          setQuery={setSearchQuery} 
          bloodGroupFilter={bloodGroupFilter} 
          setBloodGroupFilter={setBloodGroupFilter} 
        />

        {isLoading ? (
          <p className="text-center text-gray-400 mt-8">Loading donors...</p>
        ) : filteredDonors.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {visibleDonors.map((donor) => (
                <DonorCard key={donor._id} donor={donor} />
              ))}
            </div>
            
            {hasMore && (
              <div className="text-center mt-12">
                <button 
                  onClick={handleViewMore}
                  className="group flex cursor-pointer items-center gap-3 bg-[#1D3557] hover:bg-red-600 text-white font-bold px-5 py-3 rounded-2xl transition-all shadow-lg shadow-blue-900/20 mx-auto"
                >
                  View More Donors
                  <FaChevronDown className="group-hover:translate-y-1 transition-transform" />
                </button>
                <p className="text-gray-400 text-sm mt-4">
                  Showing {visibleDonors.length} of {filteredDonors.length} donors
                </p>
              </div>
            )}

            {!hasMore && filteredDonors.length > ITEMS_PER_PAGE && (
              <p className="text-center text-gray-500 mt-8">
                All {filteredDonors.length} donors displayed
              </p>
            )}
          </>
        ) : (
          <p className="text-center text-gray-500 mt-8">No donors found.</p>
        )}
      </div>
    </div>
    <HowItWorksPage/>
    <CallToAction/>
    </>
  );
};

export default BecomeDonorPage;
