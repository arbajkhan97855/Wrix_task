import React from "react";
import { Header } from "../componends/header";
import { Footer } from "../componends/footer";
import { HomeGallery } from "../componends/Home-gallery";

export function HomePage(){
    return(
        <>
        <section>
         <Header />
         <HomeGallery />
        <Footer />
        </section>
        
        </>
    )
}