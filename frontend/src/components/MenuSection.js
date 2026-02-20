import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import api from '@/lib/api';
import TableReservationForm from './TableReservationForm';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function MenuSection() {
  const [menuItems, setMenuItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showReservation, setShowReservation] = useState(false);
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'Starters', name: 'Starters' },
    { id: 'Mains', name: 'Mains' },
    { id: 'Signature Cocktails', name: 'Signature Cocktails' },
    { id: 'Craft Beer', name: 'Craft Beer' },
    { id: 'Mocktails', name: 'Mocktails' },
    { id: 'Chef Specials', name: 'Chef Specials' },
  ];

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      // For MVP, use mock data if API fails
      try {
        const response = await api.get('/menu');
        if (response.data.length > 0) {
          setMenuItems(response.data);
        } else {
          setMenuItems(getMockMenuItems());
        }
      } catch (error) {
        setMenuItems(getMockMenuItems());
      }
    } catch (error) {
      console.error('Error fetching menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMockMenuItems = () => [
    { id: '1', name: 'Chicken Wings', description: 'Spicy buffalo wings with blue cheese dip', price: 450, category: 'Starters', available: true },
    { id: '2', name: 'Nachos Supreme', description: 'Loaded nachos with cheese, jalapeños & salsa', price: 380, category: 'Starters', available: true },
    { id: '3', name: 'Grilled Chicken', description: 'Herb-marinated grilled chicken with vegetables', price: 650, category: 'Mains', available: true },
    { id: '4', name: 'Pasta Alfredo', description: 'Creamy alfredo pasta with mushrooms', price: 550, category: 'Mains', available: true },
    { id: '5', name: 'Old Fashioned', description: 'Classic whiskey cocktail with bitters', price: 550, category: 'Signature Cocktails', available: true },
    { id: '6', name: 'Bangalore Mule', description: 'Our signature twist on Moscow Mule', price: 500, category: 'Signature Cocktails', available: true },
    { id: '7', name: 'IPA Draft', description: 'Local craft IPA on tap', price: 400, category: 'Craft Beer', available: true },
    { id: '8', name: 'Virgin Mojito', description: 'Fresh mint and lime mocktail', price: 280, category: 'Mocktails', available: true },
    { id: '9', name: "Chef's Biryani", description: 'Aromatic chicken biryani with raita', price: 750, category: 'Chef Specials', available: true },
  ];

  const filteredItems = selectedCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  const groupedItems = categories.reduce((acc, cat) => {
    if (cat.id !== 'all') {
      acc[cat.id] = menuItems.filter(item => item.category === cat.id);
    }
    return acc;
  }, {});

  return (
    <section id="menu-section" className="relative min-h-screen bg-[#0F0F10] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-[#E0E0E0] mb-6">
            Drink & Dine
          </h2>
          <p className="text-lg md:text-xl text-[#A89F91] max-w-2xl mx-auto leading-relaxed">
            Experience Old Bangalore flavors with a modern twist. Our carefully curated menu brings together the warmth of tradition and contemporary taste.
          </p>
        </motion.div>

        {/* Menu Categories Accordion */}
        <div className="max-w-4xl mx-auto mb-12">
          <Accordion type="multiple" className="space-y-4">
            {Object.entries(groupedItems).map(([category, items]) => (
              items.length > 0 && (
                <AccordionItem
                  key={category}
                  value={category}
                  className="bg-[#1A120B]/50 border border-white/5 backdrop-blur-md rounded-sm overflow-hidden hover:border-[#D4AF37]/30 transition-colors"
                  data-testid={`menu-category-${category.toLowerCase().replace(/ /g, '-')}`}
                >
                  <AccordionTrigger className="px-8 py-6 hover:no-underline">
                    <span className="text-2xl md:text-3xl font-medium text-[#E0E0E0]">{category}</span>
                  </AccordionTrigger>
                  <AccordionContent className="px-8 pb-6">
                    <div className="space-y-4">
                      {items.map((item) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          className="flex justify-between items-start border-b border-dashed border-white/10 pb-4"
                          data-testid={`menu-item-${item.id}`}
                        >
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold text-[#F5E6D3] mb-2">{item.name}</h3>
                            <p className="text-[#A89F91] text-sm leading-relaxed">{item.description}</p>
                          </div>
                          <div className="ml-6 flex-shrink-0">
                            <span className="text-2xl font-bold text-[#D4AF37]">₹{item.price}</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )
            ))}
          </Accordion>
        </div>

        {/* Reserve Table CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <button
            data-testid="menu-reserve-table-btn"
            onClick={() => setShowReservation(!showReservation)}
            className="bg-[#D4AF37] text-black hover:bg-[#F5E6D3] rounded-none uppercase font-mono tracking-widest text-sm px-12 py-5 transition-all duration-300 glow-gold-hover inline-block"
          >
            {showReservation ? 'Hide Reservation Form' : 'Reserve Your Table'}
          </button>
        </motion.div>

        {/* Reservation Form */}
        {showReservation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-12"
          >
            <TableReservationForm />
          </motion.div>
        )}
      </div>

      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1554230253-017daba2b631?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwzfHxkYXJrJTIwd29vZCUyMGdyYWluJTIwdGV4dHVyZSUyMHNlYW1sZXNzfGVufDB8fHx8MTc3MTU3MzE5Mnww&ixlib=rb-4.1.0&q=85')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
    </section>
  );
}
