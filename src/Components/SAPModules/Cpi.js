import React, { useState } from 'react';
import headerImage from '../images/header.jpg';

function Cpi() {
  const [activeInfoIndex, setActiveInfoIndex] = useState(null);

  const handlePlusButtonClick = (index, e) => {
    e.stopPropagation();
    setActiveInfoIndex(activeInfoIndex === index ? null : index);
  };

  const accordionItems = [
    {
      title: 'What is SAP CPI?',
      info: (
        <div className="flex flex-wrap px-4">
          <div className="w-full lg:w-1/2">
            <p className="leading-relaxed mt-4">
              SAP Cloud Platform Integration (SAP CPI), part of the SAP Integration Suite, is a cloud-based integration platform that connects SAP and non-SAP applications, both on-premise and in the cloud. It enables seamless data and process integration across your enterprise landscape.
            </p>
            <p className="leading-relaxed mt-4">
              SAP CPI supports a wide range of integration scenarios including A2A (application-to-application), B2B (business-to-business), and cloud-to-on-premise connectivity with pre-built adapters, APIs, and standard protocols.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: 'Key Capabilities',
      info: (
        <div className="px-4">
          <ul className="space-y-4 mt-4 list-disc pl-6">
            <li>
              <span className="text-orange-400 font-semibold">Pre-built integrations and connectors</span> – Accelerate implementation with hundreds of adapters for SAP and third-party systems (SAP S/4HANA, SuccessFactors, Ariba, Salesforce, etc.).
            </li>
            <li>
              <span className="text-orange-400 font-semibold">Integration flows (iFlows)</span> – Design, deploy, and monitor integration scenarios visually with a low-code approach.
            </li>
            <li>
              <span className="text-orange-400 font-semibold">API management</span> – Publish, secure, and govern APIs for internal and external consumption.
            </li>
            <li>
              <span className="text-orange-400 font-semibold">Message transformation and mapping</span> – Support for XML, JSON, CSV, EDI, and custom formats with graphical mapping tools.
            </li>
            <li>
              <span className="text-orange-400 font-semibold">Security and connectivity</span> – Secure connectivity to on-premise systems via SAP Cloud Connector; support for OAuth, certificates, and encryption.
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: 'Use Cases',
      info: (
        <div className="px-4">
          <p className="leading-relaxed mt-4">
            SAP CPI is used for order-to-cash and procure-to-pay integration, synchronizing master data across systems, integrating CRM and ERP, connecting e-commerce and backend systems, and building hybrid landscapes that combine SAP cloud solutions with on-premise SAP or legacy systems.
          </p>
          <p className="leading-relaxed mt-4">
            Artihcus helps you design, implement, and operate SAP CPI scenarios as part of the SAP Integration Suite, ensuring reliable, scalable, and maintainable integrations across your IT landscape.
          </p>
        </div>
      ),
    },
  ];

  return (
    <>
      <section className="relative">
        <div
          className="bg-cover bg-center bg-no-repeat h-[250px]"
          style={{ backgroundImage: `url(${headerImage})` }}
        >
          <div className="container mx-auto px-4 h-full flex flex-col justify-center">
            <div className="text-center py-8">
              <h2 className="text-2xl font-bold mt-6 text-white">SAP CPI</h2>
              <p className="text-white/90 mt-2">SAP Cloud Platform Integration</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto pb-5 mt-8 px-4 sm:px-8 md:px-16 lg:px-36">
        <div className="flex flex-wrap">
          <div className="w-full lg:w-1/2 px-2">
            <div className="text-center lg:text-left">
              <span className="text-2xl font-bold text-orange-400">SAP CPI</span>
            </div>
            <p className="leading-relaxed mt-4">
              SAP Cloud Platform Integration (SAP CPI) is the cloud integration service within the SAP Integration Suite. It enables you to connect applications, data, and processes across your hybrid IT landscape with a single, unified platform.
            </p>
            <p className="leading-relaxed mt-4">
              With SAP CPI, you can build integration flows, manage APIs, and ensure secure, scalable connectivity between SAP and non-SAP systems—reducing complexity and accelerating digital transformation.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto pb-5">
        <div className="flex flex-wrap justify-center px-4 sm:px-8 md:px-16 lg:px-36">
          <div className="w-full lg:flex flex-col items-center">
            {accordionItems.map((item, index) => (
              <div key={index} className="mb-4 w-full">
                <div className="relative bg-orange-400 rounded-md shadow-lg w-full sm:w-[500px] lg:w-[1000px]">
                  <div className="px-8 py-6 text-white text-m">{item.title}</div>
                  <span
                    onClick={(e) => handlePlusButtonClick(index, e)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-2xl cursor-pointer"
                  >
                    {activeInfoIndex === index ? '−' : '+'}
                  </span>
                </div>
                {activeInfoIndex === index && (
                  <div className="mt-2 bg-gray-100 p-6 rounded-lg shadow w-full sm:w-[500px] lg:w-[1000px]">
                    {item.info}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Cpi;
