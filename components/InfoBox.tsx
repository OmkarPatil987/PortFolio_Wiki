
import React from 'react';
import { QuickFact } from '../types';

interface InfoBoxProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  facts: QuickFact[];
}

const InfoBox: React.FC<InfoBoxProps> = ({ title, subtitle, imageUrl, facts }) => {
  return (
    <table className="wiki-border w-full md:w-72 md:float-right md:ml-4 mb-4 bg-[#f8f9fa] text-[13px] border-collapse" cellPadding="3">
      <tbody>
        <tr>
          <th colSpan={2} className="bg-[#e3f3ff] text-lg font-bold p-2 text-center wiki-border border-t-0 border-l-0 border-r-0">
            {title}
          </th>
        </tr>
        {subtitle && (
          <tr>
            <td colSpan={2} className="text-center italic text-xs py-2 border-b border-[#a2a9b1]">
              {subtitle}
            </td>
          </tr>
        )}
        {imageUrl && (
          <tr>
            <td colSpan={2} className="text-center p-4 bg-white">
              <div className="border border-[#a2a9b1] p-1 inline-block">
                <img src={imageUrl} alt={title} className="max-w-full h-auto w-full" />
              </div>
            </td>
          </tr>
        )}
        {facts.map((fact, index) => (
          <tr key={index}>
            <th scope="row" className="text-left font-bold align-top w-[40%] py-1.5 px-2 border-b border-gray-100 md:border-b-0">
              {fact.label}
            </th>
            <td className="align-top py-1.5 px-2 border-b border-gray-100 md:border-b-0">
              {fact.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default InfoBox;
