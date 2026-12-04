import React, { lazy, Suspense } from "react"
const LazyVideoWithPoster = lazy(() => import('./VideoWithPoster'));
import VideoWithPoster from "./VideoWithPoster";
import arkPoster from "../assets/thumb-2.jpg"
import poster from "../assets/video-posters/memira-samuel.jpg";
import BernadotteKylberg from "../assets/video-posters/bernadotte-kylberg.jpg";
import ArmandMemira from "../assets/video-posters/memira-armand.jpg";
import ElineaYou from "../assets/video-posters/elinea-you.jpg";
import Kentaro from "../assets/video-posters/kentaro.jpg";
import Kundkraft from "../assets/video-posters/kundkraft-strongman.jpg";
import SvenskaSpel from "../assets/video-posters/svenska-spel.jpg";
import Kundkraft2 from "../assets/video-posters/kundkraft-ads.jpg";
import RickardSöderberg from "../assets/video-posters/memira-rickard.jpg";
import Berlutti from "../assets/video-posters/berluti-la.jpg";
import BerluttiTwilight from "../assets/video-posters/berluti-twilight.jpg";
import Inabo from "../assets/video-posters/inabo.jpg";



const VideoGallery = () => {





    return (

        <div className="videogallery-wrapper">
            <VideoWithPoster poster={arkPoster} videoText={"Client Ark Sports ///"} videoSrc={"https://vz-4ed57984-317.b-cdn.net/68adf5cd-4a44-42ff-bc17-07a12d214555/play_1080p.mp4"}></VideoWithPoster>
            <VideoWithPoster poster={BernadotteKylberg} videoText={"Client Bernadotte Kylberg ///"} videoSrc={"https://vz-4ed57984-317.b-cdn.net/0ed94a5f-ca1e-440d-9cc6-c1afcd82f697/play_1080p.mp4"}></VideoWithPoster>
            <VideoWithPoster poster={ArmandMemira} text2={"Feat Armand Duplantis ///"} videoText={"Client Memira ///"} videoSrc={"https://vz-4ed57984-317.b-cdn.net/b98c8963-333d-4b0c-add1-2f51cc2f1c70/play_1080p.mp4"}></VideoWithPoster>
            <VideoWithPoster poster={ElineaYou} videoText={"You ///"} text2={"Feat Elinea ///"} videoSrc={"https://vz-4ed57984-317.b-cdn.net/9f0531eb-002d-42a3-8362-c8ac86803953/play_1080p.mp4"}></VideoWithPoster>

            <Suspense>
                <VideoWithPoster poster={poster} videoText={"Client Memira ///"} text2={"Feat Samuel Fröhler ///"} videoSrc={"https://vz-4ed57984-317.b-cdn.net/60caeb68-cabc-4dba-89d2-fcb6a119d036/play_1080p.mp4"}></VideoWithPoster>
                <LazyVideoWithPoster poster={Kentaro} videoText={"Kentaro - Diary of a broken heart ///"} text2={"Feat Kentaro Mitsumori & Katja Lobas ///"} videoSrc={"https://vz-4ed57984-317.b-cdn.net/38e9f33a-2891-4e2f-8e36-720a0368c13e/play_1080p.mp4"}></LazyVideoWithPoster>
                <LazyVideoWithPoster poster={Kundkraft} videoText={"Client Kundkraft ///"} videoSrc={"https://vz-4ed57984-317.b-cdn.net/86cc90fc-7403-4be0-bc4a-ca4431b2b74e/play_1080p.mp4"}></LazyVideoWithPoster>
                <LazyVideoWithPoster poster={SvenskaSpel} videoText={"Client Svenska Spel ///"} videoSrc={"https://vz-4ed57984-317.b-cdn.net/dc1aa2d6-9650-43f3-a80f-ef4ebf6057a7/play_1080p.mp4"}></LazyVideoWithPoster>
                <LazyVideoWithPoster poster={Kundkraft2} videoText={"Client Kundkraft ///"} videoSrc={"https://vz-4ed57984-317.b-cdn.net/0e94209c-875a-40c0-be41-dcfa616fdcca/play_1080p.mp4"}></LazyVideoWithPoster>
                <LazyVideoWithPoster poster={RickardSöderberg} videoText={"Client Memira ///"} text2={"Feat Rickard Söderberg ///"} videoSrc={"https://vz-4ed57984-317.b-cdn.net/e963980b-37a2-4fed-a88c-7c58bdc7e105/play_1080p.mp4"}></LazyVideoWithPoster>
                <LazyVideoWithPoster poster={Inabo} videoText={"Client Inabo ///"} videoSrc={"https://vz-4ed57984-317.b-cdn.net/9b68a0f3-f7d6-421f-b09f-1e0c85adf231/play_1080p.mp4"}></LazyVideoWithPoster>
                <LazyVideoWithPoster poster={Berlutti} videoText={"Client Berluti ///"} videoSrc={"https://vz-4ed57984-317.b-cdn.net/15836aa9-6b68-4b85-aeea-1d6c78d73ac1/play_1080p.mp4"}></LazyVideoWithPoster>
                <LazyVideoWithPoster poster={BerluttiTwilight} videoText={"Client Berluti ///"} videoSrc={"https://vz-4ed57984-317.b-cdn.net/434b98e4-b4ed-4b8b-8f84-2dc114a0845c/play_1080p.mp4"}></LazyVideoWithPoster>

            </Suspense>


        </div>

    )

}
export default VideoGallery