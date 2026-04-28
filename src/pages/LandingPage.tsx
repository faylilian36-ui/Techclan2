import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import WhatWeDo from '../components/WhatWeDo';
import Team from '../components/Team';
import Footer from '../components/Footer';

export default function LandingPage() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <Navbar />
            <main>
                <Hero />
                <About />
                <WhatWeDo />
                <Team />
            </main>
            <Footer />
        </motion.div>
    );
}
