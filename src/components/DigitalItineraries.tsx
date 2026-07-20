'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Map, Download, WifiOff, MapPin, ChevronRight, Compass } from 'lucide-react';
import { TOURS_DATA } from '../data/toursData';
import { jsPDF } from 'jspdf';

export default function DigitalItineraries() {
  const [selectedTour, setSelectedTour] = useState(TOURS_DATA[0]);

  const handleDownloadGPX = () => {
    const gpxContent = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Northern Pakistan Tours">
  <metadata>
    <name>${selectedTour.title}</name>
    <desc>${selectedTour.shortDescription}</desc>
  </metadata>
  <trk>
    <name>${selectedTour.title} Track</name>
    <trkseg>
      <trkpt lat="36.3167" lon="74.6500"><ele>2500</ele></trkpt>
      <trkpt lat="36.4000" lon="74.7500"><ele>2800</ele></trkpt>
    </trkseg>
  </trk>
</gpx>`;
    
    const blob = new Blob([gpxContent], { type: 'application/gpx+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedTour.title.replace(/[\s/]/g, '_')}_Track.gpx`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    let yPos = 20;
    
    // Title
    doc.setFontSize(22);
    doc.setTextColor(20, 83, 45); // brand-green approx
    doc.text(selectedTour.title, 20, yPos);
    yPos += 15;
    
    // Details
    doc.setFontSize(12);
    doc.setTextColor(100, 116, 139); // slate-500
    doc.text(`Region: ${selectedTour.region} | Duration: ${selectedTour.duration} | Difficulty: ${selectedTour.difficulty}`, 20, yPos);
    yPos += 20;

    // Description
    doc.setFontSize(14);
    doc.setTextColor(30, 41, 59); // slate-800
    doc.text("Overview", 20, yPos);
    yPos += 10;
    
    doc.setFontSize(11);
    doc.setTextColor(71, 85, 105); // slate-600
    const splitDesc = doc.splitTextToSize(selectedTour.longDescription || selectedTour.shortDescription, 170);
    doc.text(splitDesc, 20, yPos);
    yPos += (splitDesc.length * 7) + 10;

    // Map & Route Visualization
    if (yPos > 180) {
      doc.addPage();
      yPos = 20;
    }

    doc.setFontSize(14);
    doc.setTextColor(30, 41, 59);
    doc.setFont("helvetica", "bold");
    doc.text("GPX Route Map Overview", 20, yPos);
    yPos += 10;

    // Draw Map Background Grid
    doc.setDrawColor(203, 213, 225); // slate-300
    doc.setFillColor(241, 245, 249); // slate-100
    doc.rect(20, yPos, 170, 90, 'FD');
    
    // Grid lines
    doc.setDrawColor(226, 232, 240); // slate-200
    doc.setLineWidth(0.5);
    for(let i=1; i<17; i++) {
      doc.line(20 + i*10, yPos, 20 + i*10, yPos + 90);
    }
    for(let i=1; i<9; i++) {
      doc.line(20, yPos + i*10, 190, yPos + i*10);
    }

    // GPX Route Line
    doc.setDrawColor(245, 158, 11); // brand-apricot / amber-500
    doc.setLineWidth(1.5);
    
    // Generic simulated trail path
    const pathX = [30, 50, 70, 90, 120, 140, 160];
    const pathY = [yPos + 70, yPos + 50, yPos + 60, yPos + 30, yPos + 40, yPos + 20, yPos + 30];
    
    for(let i=0; i<pathX.length - 1; i++) {
      doc.line(pathX[i], pathY[i], pathX[i+1], pathY[i+1]);
    }

    // Route Start / End Points
    doc.setFillColor(34, 197, 94); // Start (Green)
    doc.circle(pathX[0], pathY[0], 2.5, 'F');
    doc.setFillColor(239, 68, 68); // End (Red)
    doc.circle(pathX[pathX.length-1], pathY[pathY.length-1], 2.5, 'F');

    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 116, 139);
    doc.text("* Graphical representation of GPX track. Load the attached .GPX file in your GPS device for accurate offline navigation.", 20, yPos + 96);
    yPos += 105;

    // Itinerary
    if (selectedTour.itinerary && selectedTour.itinerary.length > 0) {
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }
      
      doc.setFontSize(14);
      doc.setTextColor(30, 41, 59);
      doc.text("Day-by-Day Itinerary", 20, yPos);
      yPos += 12;

      doc.setFontSize(11);
      selectedTour.itinerary.forEach((day) => {
        if (yPos > 260) {
          doc.addPage();
          yPos = 20;
        }
        doc.setTextColor(20, 83, 45);
        doc.setFont("helvetica", "bold");
        doc.text(`Day ${day.day}: ${day.title}`, 20, yPos);
        yPos += 7;
        
        doc.setTextColor(71, 85, 105);
        doc.setFont("helvetica", "normal");
        const splitDayDesc = doc.splitTextToSize(day.description, 170);
        doc.text(splitDayDesc, 20, yPos);
        yPos += (splitDayDesc.length * 7) + 5;
      });
    }

    doc.save(`${selectedTour.title.replace(/[\s/]/g, '_')}_Itinerary.pdf`);
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans pb-20 relative overflow-hidden" id="gpx-maps-root">
      
      {/* HERO SECTION */}
      <div className="relative h-[60vh] md:h-[50vh] w-full flex items-center justify-center bg-brand-green z-10">
        <img 
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000" 
          alt="Topographic map and compass" 
          className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-black/40"></div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <WifiOff className="w-5 h-5 text-brand-apricot" />
            <span className="text-brand-apricot font-mono tracking-[0.2em] font-bold uppercase text-xs sm:text-sm border border-brand-apricot/50 rounded-full px-4 py-1.5 bg-black/40 backdrop-blur-sm">
              Offline-Ready
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-black text-white tracking-tight leading-tight mb-4"
          >
            Digital Itineraries & <br />
            <span className="text-brand-apricot">GPX Maps</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-300 font-medium leading-relaxed max-w-2xl mx-auto"
          >
            Download detailed GPX tracks and day-by-day digital itineraries for all our treks and tours. Fully accessible offline when you're deep in the Karakoram.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-10 -mt-16 relative z-30 flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar / Tour Selection */}
          <div className="w-full lg:w-1/3 flex flex-col gap-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            <h3 className="text-xl font-display font-black text-brand-green mb-2 sticky top-0 bg-white pt-2 pb-4 z-10 border-b border-slate-100">
              Select Route
            </h3>
            {TOURS_DATA.map((tour) => (
              <button
                key={tour.id}
                onClick={() => setSelectedTour(tour)}
                className={`text-left p-4 rounded-2xl transition-all border ${
                  selectedTour.id === tour.id 
                    ? 'border-brand-green bg-brand-green/5 shadow-md' 
                    : 'border-slate-100 hover:border-brand-green/30 hover:bg-slate-50'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className={`font-bold font-display ${selectedTour.id === tour.id ? 'text-brand-green' : 'text-slate-700'}`}>
                    {tour.title}
                  </h4>
                  {selectedTour.id === tour.id && <Map className="w-4 h-4 text-brand-apricot shrink-0" />}
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500 font-semibold uppercase tracking-wider mb-2">
                  <MapPin className="w-3 h-3" /> {tour.region}
                </div>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {tour.shortDescription}
                </p>
              </button>
            ))}
          </div>

          {/* Map & Itinerary View */}
          <div className="w-full lg:w-2/3 flex flex-col gap-6">
            
            {/* Simulated Map Container */}
            <div className="bg-slate-100 rounded-3xl h-[400px] relative overflow-hidden border border-slate-200 group">
              {/* Map Background Image */}
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" 
                alt="Topographic Map" 
                className="absolute inset-0 w-full h-full object-cover opacity-50 contrast-125"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
              
              {/* Simulated GPX Track (SVG Overlay) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-xl" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path 
                  d="M10,80 Q30,60 50,70 T80,30 T90,10" 
                  fill="none" 
                  stroke="#f59e0b" /* brand-apricot */
                  strokeWidth="1.5"
                  strokeDasharray="4,2"
                  className="animate-pulse"
                />
                <circle cx="10" cy="80" r="2" fill="#ef4444" />
                <circle cx="90" cy="10" r="2" fill="#22c55e" />
              </svg>

              {/* Top Controls */}
              <div className="absolute top-4 right-4 flex gap-2">
                <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg border border-slate-200 flex items-center gap-2 text-xs font-bold text-slate-700">
                  <Compass className="w-4 h-4 text-brand-green" />
                  GPS Active
                </div>
              </div>

              {/* Bottom Info */}
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="bg-brand-apricot text-slate-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-block shadow-lg">
                  Route Preview
                </span>
                <h3 className="text-2xl md:text-3xl font-display font-black mb-2 text-white drop-shadow-md">
                  {selectedTour.title}
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-200">
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {selectedTour.region}</span>
                  <span className="flex items-center gap-1">• {selectedTour.difficulty}</span>
                  <span className="flex items-center gap-1">• {selectedTour.duration}</span>
                </div>
              </div>
            </div>

            {/* Actions & Itinerary Overview */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between bg-brand-green/5 p-6 rounded-2xl border border-brand-green/10">
              <div>
                <h4 className="text-lg font-display font-black text-brand-green mb-1">Download Resources</h4>
                <p className="text-sm text-slate-600">Get the full GPX track and offline PDF itinerary.</p>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <button onClick={handleDownloadGPX} className="flex-1 sm:flex-none bg-brand-green hover:bg-brand-green/90 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg">
                  <Download className="w-4 h-4" />
                  <span>.GPX File</span>
                </button>
                <button onClick={handleDownloadPDF} className="flex-1 sm:flex-none bg-white hover:bg-slate-50 text-brand-green border border-slate-200 font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm">
                  <Download className="w-4 h-4" />
                  <span>.PDF Guide</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
}

