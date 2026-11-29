import React, { lazy, Suspense, useState } from "react"
import VideoPlayer from "./VideoPlayer";
import VimeoVideoGallery from "./VimeoVideoGallery";
const LazyVideoWithPoster = lazy(() => import('./VideoWithPoster'));
import VideoWithPoster from "./VideoWithPoster";
import arkPoster from "../assets/thumb-2.jpg"



const VideoGallery = () => {
    const ark = arkPoster
    const poster = "https://i.vimeocdn.com/video/1793385943-1fc74352d57ac5fb94b9c81639a214c215ae50b08fe42af86bf00eb898d0d3db-d_1920x1080"
    const BernadotteKylberg = "https://i.vimeocdn.com/video/1742059276-138f42aa1f3d6740fbdaa47000ec39432de0b70df519ca031d6b57adfc404cf8-d_1920x1080"
    const ArmandMemira = "https:\/\/i.vimeocdn.com\/video\/1380992879-d5fcbbcd356a1644548e2f99b5a1e59e2acb29eda98eef0a7d5364c524166574-d_640"
    const ElineaYou = "https://i.vimeocdn.com/video/1483357440-2f150fcb8fadb96ce4224bcad47025bbd99db5291bb0cbcbe796bbdf8d221fc0-d_1920x1080"
    const Kentaro = "https://i.vimeocdn.com/video/1455798545-5e5954a060efd98291735f773489191b714f5c41f99145c0a0fa397292b0f273-d_1920x1080"
    const Kundkraft = "https://i.vimeocdn.com/video/1034549648-15ea33fbdd8014240526befc7bc7c4f230c9038e8a154862044172282eeccc12-d_1920x1080"
    const SvenskaSpel = "https:\/\/i.vimeocdn.com\/video\/1217105317-ef3f4736a53cac4e9b4d0380b9de4f99ffcbce67b0c5596944c0cea4fc083828-d_640"
    const Kundkraft2 = "https://i.vimeocdn.com/video/977588542-8563196ae50e5792daedf2d2704ce7c9c19935684d87b134156c48c4df118ad4-d_1920x1080"
    const RickardSöderberg = "https://i.vimeocdn.com/video/1793383700-9dfcc6e5b288d743feb57c1672bbca89e10862d81f6844f266cf167bc9f03770-d_1920x1080"
    const Berlutti = "https:\/\/i.vimeocdn.com\/video\/767554571-d7ef5f3af5088ae4100dbf1852e846717282998a32fdde78a538db0ffa8ff8cb-d_640"
    const BerluttiTwilight = "https:\/\/i.vimeocdn.com\/video\/750896747-5b612bee048dd022e39f4ce320a5e4e3f96c713e144b74f86100b93398ecc534-d_640"
    const Inabo = "https://i.vimeocdn.com/video/751242983-0b453e217308a7d272aad90c254f87ebbd009f749b10ca31997ccd98a4529d11-d_1920x1080"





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