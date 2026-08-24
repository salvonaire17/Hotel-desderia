/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Rooms } from './pages/Rooms';
import { RoomDetails } from './pages/RoomDetails';
import { Dining } from './pages/Dining';
import { Services } from './pages/Services';
import { Events } from './pages/Events';
import { Gallery } from './pages/Gallery';
import { About } from './pages/About';
import { LocationPage } from './pages/Location';
import { Contact } from './pages/Contact';
import { Booking } from './pages/Booking';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="rooms" element={<Rooms />} />
            <Route path="rooms/:id" element={<RoomDetails />} />
            <Route path="dining" element={<Dining />} />
            <Route path="services" element={<Services />} />
            <Route path="events" element={<Events />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="about" element={<About />} />
            <Route path="location" element={<LocationPage />} />
            <Route path="contact" element={<Contact />} />
            <Route path="booking" element={<Booking />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

