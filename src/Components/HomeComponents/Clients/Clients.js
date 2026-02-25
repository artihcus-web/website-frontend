import React from 'react';
import KPMG from '../../images/kpmg.jpg';
import Colgate from '../../images/colgate.jpg';
import Innovapptive from '../../images/innovaptive.jpg';
import Merck from '../../images/Merk-2.jpg';
import TechMahindra from '../../images/tech.jpg';
import Vishal from '../../images/VMM-1.png';
import LTM from '../../images/LTM.png';
import Phoenix from '../../images/phonex.jpg';
import Infokrafts from '../../images/infokrafts.svg';
import Techwave from '../../images/techwave.jpg';
import NTTData from '../../images/NTT.png';
import Lohiacorp from '../../images/Lohiacorp.png';
import Danfoss from '../../images/danfoss.png';
import Kagool from '../../images/kagool.png';
import yash from '../../images/yashh.jpeg';
import accenture from '../../images/accenture.png';
import capgemini from '../../images/capgemini.png';
import Franke from '../../images/Franke.png';
import somany from '../../images/somany.png';
import madjid from '../../images/majid-al-futtaim.png';
import element from '../../images/element.png';
import kito from '../../images/kitoo.png';
import seliggroups from '../../images/seliggroup.png';
import daikin from "../../images/daikin.png";
import fusion from "../../images/fusion.png";
import vishalairplaza from "../../images/vishalairplaza.png";
import bajaj from "../../images/bajaj.png";
import johnkeelles from "../../images/johnkeelles.png";
import ibm from "../../images/ibm.png";
import stellium from "../../images/stellium.png";
import pwc from "../../images/pwc.png";
import { useSiteContent } from '../../../context/SiteContentContext';

const LEFT_KEYS = ['client_kpmg','client_colgate','client_innovapptive','client_infokrafts','client_merck','client_somany','client_vishal','client_ltm','client_majid','client_element','client_kito','client_danfoss','client_daikin','client_franke','client_lohiacorp','client_selig','client_vishalairplaza','client_bajaj'];
const RIGHT_KEYS = ['client_kpmg','client_techmahindra','client_nttdata','client_techwave','client_yash','client_accenture','client_capgemini','client_ltm','client_kagool','client_phoenix','client_fusion','client_johnkeelles','client_ibm','client_stellium','client_pwc'];
const LEFT_FALLBACKS = [KPMG,Colgate,Innovapptive,Infokrafts,Merck,somany,Vishal,LTM,madjid,element,kito,Danfoss,daikin,Franke,Lohiacorp,seliggroups,vishalairplaza,bajaj];
const RIGHT_FALLBACKS = [KPMG,TechMahindra,NTTData,Techwave,yash,accenture,capgemini,LTM,Kagool,Phoenix,fusion,johnkeelles,ibm,stellium,pwc];

const Clients = () => {
  const { getImage } = useSiteContent();
  const leftLogos = LEFT_KEYS.map((key, i) => getImage(key) || LEFT_FALLBACKS[i]);
  const rightLogos = RIGHT_KEYS.map((key, i) => getImage(key) || RIGHT_FALLBACKS[i]);
 
  const LogoGrid = ({ logos }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {logos.map((logo, index) => (
        <div
          key={index}
          className="bg-white rounded-lg p-1 flex items-center justify-center h-14 transform hover:scale-105 transition-transform duration-300"
        >
          <img src={logo} alt={`Logo ${index + 1}`} className="max-w-full max-h-full object-contain" />
        </div>
      ))}
    </div>
  );
 
  return (
    <div className="bg-black py-4">
      <div className="container mx-auto px-4">
        {/* Title Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center text-center mb-8 relative">
          <div>
            <h1 className="text-4xl md:text-4xl font-semibold text-white flex justify-center items-center h-full">
              Clients
            </h1>
            {/* Combined Line Design */}
            <div className="relative w-full flex justify-center mt-2">
              {/* White Line */}
              <div className="absolute bg-white h-[1px] w-[50%] opacity-50"></div>
              {/* Orange Line */}
              <div className="bg-orange-500 h-[4px] w-16 z-10"></div>
            </div>
          </div>
          {/* Only visible on md screens and above */}
          <div className="hidden md:block">
            <h1 className="text-4xl md:text-4xl font-semibold text-white flex justify-center items-center h-full">
              Partners
            </h1>
            {/* Combined Line Design */}
            <div className="relative w-full flex justify-center mt-2">
              {/* White Line */}
              <div className="absolute bg-white h-[1px] w-[50%] opacity-50"></div>
              {/* Orange Line */}
              <div className="bg-orange-500 h-[4px] w-16 z-10"></div>
            </div>
          </div>
          {/* Vertical Divider Line */}
          <div className="absolute inset-y-0 left-1/2 w-[1px] bg-white opacity-50 transform -translate-x-1/2"></div>
        </div>
 
        {/* Logos Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <LogoGrid logos={leftLogos} />
          {/* Right Logos for larger screens */}
          <div className="md:hidden mt-12">
            {/* Partners Section for Mobile */}
            <h1 className="text-4xl font-semibold text-white text-center">Partners</h1>
            <div className="relative w-full flex justify-center mt-2">
              {/* White Line */}
              <div className="absolute bg-white h-[1px] w-[50%] opacity-50"></div>
              {/* Orange Line */}
              <div className="bg-orange-500 h-[4px] w-16 z-10"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              <LogoGrid logos={rightLogos} />
            </div>
          </div>
          {/* Left Logos */}
          <div className="md:block hidden">
            <LogoGrid logos={rightLogos} />
          </div>
        </div>
      </div>
    </div>
  );
};
 
export default Clients;