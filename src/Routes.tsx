import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./shared/layout/Layout";
import HomePage from "./features/Home/HomePage";
import AboutPage from "./features/About/AboutPage";
import DestinationPaege from "./features/Destination/DestinationPaege.tsx";
import TourPage from "./features/Tour/TourPage.tsx";
import  BlogPage from "./features/Blog/BlogPage.tsx";

const AppRoutes: React.FC = () => {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="destination" element={<DestinationPaege />} />
                <Route path="tour" element={<TourPage />} />
                <Route path="blog" element={<BlogPage />} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;
