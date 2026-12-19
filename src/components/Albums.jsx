import Layout from "./Layout";
import Album from "../Album";
import {useState, useEffect} from "react";
import AlbumPreview from "../AlbumPreview";
import AlbumInfo from "../AlbumInfo";
import Lyrics from "../Lyrics";
import albumsList from "../albumData";

export default function Albums(){
    
    const yearFilters = ["All","2026", "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018"];
    const [previewAlbum, setPreviewAlbum]= useState(albumsList[0]);

    let albumsSorted= albumsList.sort((a, b) => b.year - a.year);
    const [albumsDisplay, setAlbumsDisplay]= useState(albumsSorted);

    const [selectedSong, setSelectedSong]= useState(null);
    const [songSelected, setSongSelected]= useState(false); //for showing lyrics 

    const [isPreviewVisible, setPreviewVisible] = useState(true);
    const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth > 850);

    // Monitor window resizing
    useEffect(() => {
        const handleResize = () => {
            setIsLargeScreen(window.innerWidth > 850);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    
    //for clicking on the album from album card:
    const handleChange=(album)=>{
        setPreviewAlbum(album);
        hideLyrics();
        setPreviewVisible(true);
    }
    const showLyrics = (song) => {
        setSelectedSong(song);
        setSongSelected(true);
    };

    // Hide lyrics view
    const hideLyrics = () => {
        setSongSelected(false);
        setSelectedSong(null);
    };
    
    //gets list of filtered objects by year (if button 'All' is selected, will sort in descending order)
    const filterYear= (year)=>{
        if (year==="All"){
            setAlbumsDisplay(albumsSorted);
        }
        else{
            let filteredList = albumsList.filter(album=> album.year === year);
            setAlbumsDisplay(filteredList);
        }

    }

    const togglePreview = () => {
        setPreviewVisible(!isPreviewVisible);
    };

    //layout for the preview card:
    const standardPreview = (
        <div className="preview-container" id="previews"  style={{border:`5px solid ${previewAlbum.color}`}}>
            {songSelected? 
             <div className="exit">
                    <div className="btn-exit" onClick={() => hideLyrics()}>
                        <ion-icon name="close" size="large"></ion-icon>
                    </div>
            </div>:""}
            <div className="left">
                {!songSelected && <AlbumInfo {...previewAlbum} showLyrics={showLyrics} />}
                {songSelected && selectedSong && (
                    <Lyrics lyrics={selectedSong.lyrics} name={selectedSong.title} closeLyrics={hideLyrics} />
                )}
            </div>
            {previewAlbum&& <AlbumPreview {...previewAlbum} songSelected={songSelected}/>}
        </div>
    );
    const smallerPreview = (
        <div className="preview-container" id="previews"  style={{border:`5px solid ${previewAlbum.color}`}}>
            {isPreviewVisible? <div className="hide-preview" onClick={()=>{if (songSelected) {hideLyrics();} else {togglePreview();}}}>
                <ion-icon name="close" size="large"></ion-icon> 
            </div>: ""}
            {previewAlbum&& 
            <div className="preview-cover">
                <img src={previewAlbum.imgSrc} alt={previewAlbum.name} />
            </div>}
            <div className="left">
                {!songSelected && <AlbumInfo {...previewAlbum} showLyrics={showLyrics} />}
                {songSelected && selectedSong && (
                    <Lyrics lyrics={selectedSong.lyrics} name={selectedSong.title} closeLyrics={hideLyrics} />
                )}
            </div>
        </div>
    );
    //for the filter options:
    const filter =(
        <div className="filter-menu">
            <div className="a-title">
                <h2>Albums</h2>
            </div>
            <div className="filter-buttons">
                {yearFilters.map((year, index)=>(
                    <div className="menu-option" key={index}><div><button className="btn-filter" onClick={()=>filterYear(year)}>{year}</button></div></div>
                ))}
            </div>
        </div>
    );

    return (
        <Layout>
            <div className="albums-main-container">
                {isPreviewVisible?<div className="albums-main">
                    {isLargeScreen?standardPreview:smallerPreview}
                </div>: ""}
                {filter}
                <div className="filter-info" style={{ marginTop: !isPreviewVisible ? "70px" : "10px" }}>
                    Select an album to view more information about it
                </div>
                <div className="albums-container">
                    <div className="albums">
                        {albumsDisplay.length > 0 ? albumsDisplay.map((album) => (
                            <Album key={album.id} {...album} previewClicked={() => handleChange(album)} />
                        )) : <p>No albums found.</p>
                        }
                    </div>
                </div>
            </div>
        </Layout>
    );
}