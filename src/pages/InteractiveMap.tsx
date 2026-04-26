import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Map, Search, Info, Camera, Mountain, Building, Palette, Book, Star } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import PageHero from '../components/PageHero';

interface Region {
  id: string;
  name: string;
  description: string;
  artTypes: string[];
  landmarks: {
    name: string;
    type: 'archaeological' | 'historical' | 'art';
    description: string;
    image: string;
    coordinates: [number, number];
  }[];
}

const regions: Region[] = [
  {
    id: 'tabuk',
    name: 'تبوك',
    description: 'منطقة غنية بالآثار التاريخية والنقوش القديمة',
    artTypes: ['نقوش صخرية', 'فن صخري', 'آثار قديمة'],
    landmarks: [
      {
        name: 'مدائن صالح',
        type: 'archaeological',
        description: 'موقع أثري يضم مقابر منحوتة في الصخر وواجهات معمارية فريدة',
        image: '/assets/landmarks/landmark_madain_saleh_1777142856006.png',
        coordinates: [26.8088, 37.9418]
      },
      {
        name: 'قلعة تيماء',
        type: 'historical',
        description: 'قلعة تاريخية تعود إلى العصر النبطي وتضم نقوشاً وزخارف قديمة',
        image: '/assets/landmarks/landmark_madain_saleh_1777142856006.png',
        coordinates: [27.6258, 38.5528]
      },
      {
        name: 'بئر هداج',
        type: 'archaeological',
        description: 'بئر تاريخي يعود تاريخه إلى العصر النبطي مع نقوش صخرية محيطة',
        image: '/assets/landmarks/landmark_alula_1777142884592.png',
        coordinates: [27.5833, 38.5333]
      }
    ]
  },
  {
    id: 'hail',
    name: 'حائل',
    description: 'موطن النقوش الصخرية القديمة وجبل أم سنمان التاريخي',
    artTypes: ['نقوش صخرية', 'رسومات حيوانية', 'كتابات قديمة'],
    landmarks: [
      {
        name: 'جبل أم سنمان',
        type: 'archaeological',
        description: 'موقع أثري يضم مجموعة من النقوش الصخرية القديمة التي تصور الحياة القديمة',
        image: '/assets/landmarks/landmark_hail_1777142870160.png',
        coordinates: [27.5219, 41.6957]
      },
      {
        name: 'قصر العان',
        type: 'historical',
        description: 'قصر تاريخي يعكس العمارة التقليدية في المنطقة مع زخارف فريدة',
        image: '/assets/landmarks/landmark_hail_1777142870160.png',
        coordinates: [27.5236, 41.7208]
      },
      {
        name: 'جبة',
        type: 'archaeological',
        description: 'موقع غني بالنقوش الصخرية التي تصور مشاهد من الحياة القديمة',
        image: '/assets/landmarks/landmark_hail_1777142870160.png',
        coordinates: [27.5647, 41.9833]
      }
    ]
  },
  {
    id: 'alula',
    name: 'العلا',
    description: 'واحة تاريخية تضم كنوزاً أثرية وتراثية',
    artTypes: ['نحت صخري', 'فنون قديمة', 'عمارة تقليدية'],
    landmarks: [
      {
        name: 'جبل الفيل',
        type: 'archaeological',
        description: 'تكوين صخري طبيعي يشبه الفيل مع نقوش صخرية محيطة',
        image: '/assets/landmarks/landmark_alula_1777142884592.png',
        coordinates: [26.6351, 37.9543]
      },
      {
        name: 'البلدة القديمة',
        type: 'historical',
        description: 'مدينة تاريخية بمبانيها الطينية التقليدية وزخارفها المميزة',
        image: '/assets/landmarks/landmark_madain_saleh_1777142856006.png',
        coordinates: [26.6208, 37.9129]
      },
      {
        name: 'ديوان الملك',
        type: 'historical',
        description: 'مبنى تاريخي يعكس العمارة التقليدية مع زخارف وتصاميم فريدة',
        image: '/assets/landmarks/landmark_alula_1777142884592.png',
        coordinates: [26.6183, 37.9150]
      }
    ]
  },
  {
    id: 'riyadh',
    name: 'الرياض',
    description: 'العاصمة التاريخية وموطن القصور والمباني التراثية',
    artTypes: ['عمارة تقليدية', 'فنون إسلامية', 'خط عربي'],
    landmarks: [
      {
        name: 'قصر المصمك',
        type: 'historical',
        description: 'قصر تاريخي يمثل العمارة النجدية التقليدية مع زخارف هندسية مميزة',
        image: '/assets/landmarks/landmark_riyadh_1777142899099.png',
        coordinates: [24.6280, 46.7128]
      },
      {
        name: 'الدرعية التاريخية',
        type: 'historical',
        description: 'موقع تراثي يضم مباني طينية وزخارف تقليدية تعكس التراث النجدي',
        image: '/assets/landmarks/landmark_riyadh_1777142899099.png',
        coordinates: [24.7442, 46.5830]
      },
      {
        name: 'قصر المربع',
        type: 'art',
        description: 'قصر تاريخي يضم مجموعة من الزخارف والنقوش الإسلامية',
        image: '/assets/landmarks/landmark_riyadh_1777142899099.png',
        coordinates: [24.6375, 46.7147]
      }
    ]
  },
  {
    id: 'makkah',
    name: 'مكة المكرمة',
    description: 'مهد الحضارة الإسلامية والفن الإسلامي',
    artTypes: ['خط عربي', 'زخارف إسلامية', 'عمارة إسلامية'],
    landmarks: [
      {
        name: 'المسجد الحرام',
        type: 'art',
        description: 'يضم أروع نماذج الفن والعمارة الإسلامية والخط العربي',
        image: '/assets/landmarks/landmark_makkah_1777142912543.png',
        coordinates: [21.4225, 39.8262]
      },
      {
        name: 'متحف عمارة الحرمين',
        type: 'art',
        description: 'يعرض تاريخ العمارة والفنون الإسلامية في الحرمين الشريفين',
        image: '/assets/landmarks/landmark_makkah_1777142912543.png',
        coordinates: [21.4178, 39.8256]
      }
    ]
  },
  {
    id: 'madinah',
    name: 'المدينة المنورة',
    description: 'مدينة تاريخية تضم آثاراً إسلامية وفنوناً تراثية',
    artTypes: ['عمارة إسلامية', 'خط عربي', 'زخارف إسلامية'],
    landmarks: [
      {
        name: 'المسجد النبوي',
        type: 'art',
        description: 'تحفة معمارية تجمع بين الفن الإسلامي الأصيل والتصميم المعاصر',
        image: '/assets/landmarks/landmark_madinah_1777142929600.png',
        coordinates: [24.4672, 39.6112]
      },
      {
        name: 'متحف دار المدينة',
        type: 'art',
        description: 'يعرض مجموعة من القطع الفنية والتراثية التي تعكس تاريخ المدينة',
        image: '/assets/landmarks/landmark_madinah_1777142929600.png',
        coordinates: [24.4685, 39.6091]
      }
    ]
  }
];

const customIcon = new Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const InteractiveMap = () => {
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRegions = regions.filter(region =>
    region.name.includes(searchQuery) ||
    region.description.includes(searchQuery) ||
    region.artTypes.some(type => type.includes(searchQuery))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Header */}
      <PageHero 
        title="الطفل والفخر الوطني" 
        description="خريطة المعالم والتراث السعودي" 
        imageUrl="/assets/gallery-stories/saudi_boy_flag_1777142076556.png" 
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-lg p-3 md:p-6"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-4 md:mb-8 mobile-page-header">
          <div>
            <h1 className="text-xl md:text-3xl font-bold text-primary-900 title-font">
              خريطة التراث الفني
            </h1>
            <p className="text-sm text-gray-600 mt-1 body-font hidden md:block">
              اكتشف المواقع التاريخية والفنية في المملكة العربية السعودية
            </p>
          </div>
          <div className="relative w-full md:w-auto">
            <input
              type="text"
              placeholder="ابحث عن منطقة أو نوع فني..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-64 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 mobile-search-input"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          <div className="md:col-span-3 bg-gray-50 rounded-lg p-3 md:p-4 order-2 md:order-1">
            <h3 className="text-lg font-semibold mb-4 title-font">المناطق</h3>
            <div className="space-y-3">
              {filteredRegions.map((region) => (
                <button
                  key={region.id}
                  onClick={() => setSelectedRegion(region)}
                  className={`w-full p-4 rounded-lg transition-colors text-right ${
                    selectedRegion?.id === region.id
                      ? 'bg-primary-100 text-primary-900'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <h4 className="font-semibold title-font">{region.name}</h4>
                  <p className="text-sm text-gray-600 mt-1 body-font">{region.description}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {region.artTypes.map((type, index) => (
                      <span
                        key={index}
                        className="text-xs bg-white px-2 py-1 rounded-full text-gray-600"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-9 order-1 md:order-2">
            <div className="bg-gray-100 rounded-lg overflow-hidden h-[350px] md:h-[600px] mobile-map-container">
              <MapContainer
                center={[24.7136, 46.6753]}
                zoom={5}
                scrollWheelZoom={true}
                className="h-full"
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {regions.flatMap(region =>
                  region.landmarks.map(landmark => (
                    <Marker
                      key={`${region.id}-${landmark.name}`}
                      position={landmark.coordinates}
                      icon={customIcon}
                      eventHandlers={{
                        click: () => setSelectedRegion(region),
                      }}
                    >
                      <Popup>
                        <div className="text-center">
                          <h3 className="font-bold mb-1">{landmark.name}</h3>
                          <p className="text-sm text-gray-600">{landmark.description}</p>
                        </div>
                      </Popup>
                    </Marker>
                  ))
                )}
              </MapContainer>
            </div>

            {selectedRegion && (
              <div className="mt-6 bg-white rounded-lg shadow-md p-4">
                <h2 className="text-2xl font-bold mb-4 title-font">{selectedRegion.name}</h2>
                <p className="text-gray-600 mb-4 body-font">{selectedRegion.description}</p>

                <h3 className="font-semibold mb-2 title-font">المعالم التاريخية:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mobile-landmark-grid">
                  {selectedRegion.landmarks.map((landmark, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        {landmark.type === 'archaeological' && <Mountain className="w-5 h-5 text-primary-500" />}
                        {landmark.type === 'historical' && <Building className="w-5 h-5 text-primary-500" />}
                        {landmark.type === 'art' && <Palette className="w-5 h-5 text-primary-500" />}
                        <h4 className="font-semibold title-font">{landmark.name}</h4>
                      </div>
                      <p className="text-sm text-gray-600 mb-2 body-font">{landmark.description}</p>
                      <img
                        src={landmark.image}
                        alt={landmark.name}
                        className="w-full h-40 object-cover rounded-lg"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default InteractiveMap;