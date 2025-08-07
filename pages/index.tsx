import React from 'react';
import Head from 'next/head';
import MainLayout from '../components/MainLayout';

const KenyaAirwaysDashboard: React.FC = () => {
  return (
    <>
      <Head>
        <title>Kenya Airways MRO - Inventory Management Dashboard</title>
        <meta name="description" content="Kenya Airways MRO Inventory Management System Dashboard" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <MainLayout />
    </>
  );
};

export default KenyaAirwaysDashboard;