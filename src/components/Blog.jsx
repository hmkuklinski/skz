import BlogEntry from "../BlogEntry";
import Layout from "./Layout";

export default function Blog(){
    return (
      <Layout>
        <div className="blog">
          <div className="blog-container">
            <BlogEntry 
              imgsrc={"/news/deadpool.webp"}
              title={"Deadpool and Wolverine- newest Stray Kids Members?"}
              date={"August 19th, 2024"}
              prev={"The friendship of Ryan Reynolds and Bangchan leads to a Deadpool and Wolverine cameo in the Chk Chk Boom MV."}
              article={"https://www.rollingstone.com/music/music-news/ryan-reynolds-hugh-jackman-stray-kids-chk-chk-boom-video-1235063806/"}
              sub={"Hannah Kuklinski"}
            />
            <BlogEntry 
              imgsrc={"/news/chkchkboom.png"}
              title={"Stray Kids Win ShowChampion Award with Chk Chk Boom"}
              date={"August 16th, 2024"}
              prev={"Stray Kids received Show Champion's Song Award for their title track Chk Chk Boom. It is their 3rd straight win on Show Champion."}
              article={"https://www.msn.com/en-us/money/companies/stray-kids-wins-no1-position-on-show-champion-with-ates-title-track-chk-chk-boom/ar-AA1oPt0Q?ocid=BingNewsSerp"}
              sub={"Hannah Kuklinski"}
            />
            <BlogEntry 
              imgsrc={"/news/dominate-tour.jpg"}
              title={"Stray Kids announce dominATE World Tour"}
              date={"July 9th, 2024"}
              prev={"Shortly after the release of ATE album, Stray Kids announce a World Tour from 2024-2025."}
              article={"https://www.nme.com/news/music/stray-kids-2024-2025-dominate-world-tour-tickets-dates-more-3773044"}
              sub={"Hannah Kuklinski"}
            />
            <BlogEntry 
              imgsrc={"/news/billboard.png"}
              title={"Stray Kids hit #1 on Billboard Music Chart"}
              date={"June 13th, 2024"}
              prev={"The 5-STAR album received max ratings from listeners, who ended up pushing the album to the top spot of the Billboard 200 shortly after its release."}
              article={"https://www.billboard.com/music/music-news/stray-kids-thank-fans-5-star-number-1-billboard-200-1235352544/"}
              sub={"Hannah Kuklinski"}
            />
            <BlogEntry 
              imgsrc={"/news/charlieputh.png"}
              title={"Stray Kids Collab with Charlie Puth"}
              date={"May 14th, 2024"}
              prev={"Lastest collab spoiled by Tommy Hilfiger - Lose my Breath featuring Charlie Puth"}
              article={"https://www.billboard.com/music/pop/stray-kids-interview-lose-my-breath-2024-tour-album-1235683299/"}
              sub={"Hannah Kuklinski"}
            />
            <BlogEntry 
              imgsrc={"/news/daesang.webp"}
              title={"Stray Kids Win Daesang"}
              date={"April 11, 2024"}
              prev={"At the Asian Star Entertainment Awards, Stray Kids took home the Album of the Year award and Best Group award."}
              article={"https://www.allkpop.com/article/2024/04/stray-kids-triumphs-and-bags-the-daesang-award-at-2024-asea-asia-star-entertainer-awards"}
              sub={"Hannah Kuklinski"}
            />
            <BlogEntry 
              imgsrc={"/news/birthday.webp"}
              title={"Stray Kids celebrate 6th birthday"}
              date = {"March 25, 2024"}
              prev={"In a heartfelt tribute to Stays, the group released messages to fans on Instagram and released new content on YouTube."}
              article ={"https://www.sportskeeda.com/pop-culture/news-stray-kids-celebrate-6th-year-debut-anniversary-special-instagram-posts-message-live-session"}
              sub={"Hannah Kuklinski"}
            />
            <BlogEntry 
              imgsrc={"/news/vmas.avif"}
              title={"Stray Kids make history at VMAs"}
              date={"September 17th, 2023"}
              prev={"For many, Stray Kids winning an award at the VMAs was not the main event. Many were eager to see how other celebrities, particularly Taylor Swift, reacted to their killer performance."}
              article={"https://www.forbes.com/sites/hughmcintyre/2023/09/13/stray-kids-and-txt-made-the-2023-mtv-vmas-historic-for-k-pop-stars/"}
              sub={"Hannah Kuklinski"}
            />
            <BlogEntry 
              imgsrc={"/news/vlive.webp"}
              title={"Why BangChan Stopped Going Live: Will He Return for Stay's Birthday?"}
              date={"July 24th, 2023"}
              prev={"It's been approximately 2 months since Stays have last seen BangChan in Channie's Room."}
              article={"https://www.nme.com/news/music/stray-kids-bang-chan-isnt-allowed-continue-livestream-series-chans-room-3490087"}
              sub={"Hannah Kuklinski"}
            />
            <BlogEntry 
              imgsrc={"/news/versace.png"}
              title={"Hyunjin is Versace's new Global Ambassador!"}
              date={"July 24th, 2023"}
              prev={"This 4th generation kpop group has made a big breakthrough in regards to recent sponsorship brands and ambassador titles."}
              article={"https://www.billboard.com/music/music-news/stray-kids-hyunjin-versace-global-brand-ambassador-1235375281/"}
              sub={"Hannah Kuklinski"}
            />
            <BlogEntry 
              imgsrc={"/news/lollapalooza.jpg"}
              title={"StrayKids headline Lolapalooza in Paris, France"}
              date={"July 24th, 2023"}
              prev={"The first-time appearance of 5STAR songs in a live performance! SKZ tore the stage up (and their pants)."}
              article={"https://www.soompi.com/article/1564219wpp/stray-kids-to-headline-lollapalooza-paris"}
              sub={"Hannah Kuklinski"}
            />
          </div>
        </div>
      </Layout>
    );
}