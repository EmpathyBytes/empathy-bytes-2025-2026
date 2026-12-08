import React from 'react';
import NewNavbar from '../components/new_navbar';
import NewFooter from '../components/new_footer';
import "../styles/all.css";
import "../styles/new_navstyles.css";
import "../styles/emotions-page.css";
import loadable from '@loadable/component';

const Map = loadable(() => import('../components/Map'), {
  ssr: false,
});

const EmotionsPage = () => {
    return (
        <>
            <NewNavbar />
            <main className="emotions-page">
                <div className="emotions-map-container">
                    <Map style={{ height: '100%', width: '100%' }} />
                </div>
            </main>
            <NewFooter />
        </>
    );
};

export default EmotionsPage;
