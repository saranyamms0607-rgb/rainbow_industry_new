import React, { useEffect } from 'react';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Teams from '../components/Teams/Teams';
import Products from '../components/Products/Products';
import Contact from '../components/Contact/Contact'; // Keep Contact on Home or move to Footer/global?
// User probably wants Contact on Home.

const Home = () => {
    useEffect(() => {
        // Check for hash and scroll if needed when landing back on Home
        const hash = window.location.hash;
        if (hash.includes('#')) {
            // HashRouter puts the hash in the URL like /#/ so window.location.hash might be #/ or #/about
            // But here we are looking for ID hash like #about.
            // With HashRouter, the URL is http://site/#/about.
            // Wait, window.location.hash in HashRouter is the whole path.
            // If we navigated to /#about, it might be tricky.
            // Let's rely on the assumption that we handle "scrolling to section" via the Navbar helper or here.

            // Actually, simpler: just check if there's a second hash or purely rely on passed state? 
            // Let's just default to top if no special action.

            // If the URL is just #/, scroll to top.
            if (hash === '#/' || hash === '') {
                window.scrollTo(0, 0);
            }
        } else {
            window.scrollTo(0, 0);
        }
    }, []);

    return (
        <>
            <Hero />
            <About />
            <Teams />
            <Products />
            <Contact />
        </>
    );
};

export default Home;
