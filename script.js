document.getElementById("state-selection").addEventListener("submit", function(event) {
    event.preventDefault();

    let State = document.getElementById("state-dropdown").value;
    let availableAttractions = document.getElementById("attraction-cards");

    console.log("State: ", State);
    console.log("Attraction: ", availableAttractions);

    if (State === "AL") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Alabama!</h2>
        <div class="attraction-cards">
            <h3>Alabama Gulf Coast Zoo</h3>
            <p>Prepare to be amazed by the animals at the Alabama Gulf Coast Zoo!</p>
            <a href= "https://www.alabamagulfcoastzoo.com/plan-your-visit/?utm_source=googlecpc&utm_medium=search&utm_id=compassmedia&gad_source=1&gad_campaignid=2061873065&gbraid=0AAAAACutLchjLlHJmBZL66_YCVd3XKpXD&gclid=EAIaIQobChMI2Knwh_CQmAMVWYbCCB2vUwcjEAAYAiAAEgK3VfD_BwE">Visit Here</a>
        </div>`;

    }

    else if (State === "AK") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Alaska!</h2>
        <div class="attraction-cards">
            <h3>Alaska Mushing School</h3>
            <p>Experience a once in a life time opportunity thats native to Alaska!</p>
            <a href= "https://www.alaskamushingschool.com/?gad_source=1&gad_campaignid=730930928&gbraid=0AAAAADN6Rmn4D6BDvb4VDqbNvBWpP7vfO&gclid=EAIaIQobChMIwtSUhPmQmAMVvQ6HAx0KSCRcEAAYASAAEgL1gPD_BwE">Visit Here</a>
        </div>`;
    }

    else if (State === "AZ") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Arizona!</h2>
        <div class="attraction-cards">
            <h3>Canyon Ministeries</h3>
            <P>Explore the Grand Canyon on a sunset tour!</p>
            <a href="https://canyonministries.org/tours/?gad_source=1&gad_campaignid=612062877&gbraid=0AAAAADgNIa19GLoLazIdDSiWQzO2EdECD&gclid=EAIaIQobChMIr77BwPqQmAMVbC6HAx1-wAYwEAAYAiAAEgIlz_D_BwE">Visit Here</a>
        </div>`;
    }

    else if (State === "AR") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Arkansas!</h2>
        <div class="attraction-cards">
            <h3>Hot Springs National Park</h3>
            <p>Explore the historic bathhouses at the Hot Springs National Park!</p>
            <a href="https://www.nps.gov/hosp/index.htm">Visit Here</a>
        </div>`
    }

    else if (State === "CA") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore California!</h2>
        <div class= "attraction-cards">
            <h3>Disneyland Park</h3>
            <p>Enjoy the Happiest Place on Earth!</p>
            <a href= "https://disneyland.disney.go.com/destinations/disneyland/?CMP=OKC-330339_GM_DLR_destination_disneylandpark_NA">Visit Here</a>
        </div>`
    }

    else if (State === "CO") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Colorado</h2>
        <div class= "attraction-cards">
            <h3>Rocky Mountain National Park</h3>
            <p>Experience the great outdoors at the Rocky Mountain National Park</p>
            <a href= "https://www.nps.gov/romo/index.htm">Visit Here</a>
        </div>`
    }

    else if (State === "CT") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Connecticut!</h2>
        <div class= "attraction-cards">
            <h3>Mystic Seaport Museum</h3>
            <p>Enjoy a little bit of history at the Mystic Seaport Museum</p>
            <a href= "https://mysticseaport.org/">Visit Here</a>
        </div>`
    }

    else if (State === "DE") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Delaware!</h2>
        <div class= "attraction-cards">
            <h3>Fort Delaware State Park</h3>
            <p>Experience what it was like during the Civil War at Fort Delaware State Park</p>
            <a href= "https://www.destateparks.com/park/fort-delaware/">Visit Here</a>
        </div>`
    }

    else if (State === "FL") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Florida!</h2>
        <div class= "attraction-cards">
            <h3>Everglades National Park</h3>
            <p>Explore the tropical wetlands of Florida</p>
            <a href= "https://www.nps.gov/ever/index.htm">Visit Here</a>
        </div>`
    }

    else if (State === "GA") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Georgia!</h2>
        <div class= "attraction-cards">
            <h3>Georgia Aquarium</h3>
            <p>Enjoy the majestic ocean life at the Georgia Aquarium</p>
            <a href= "https://www.georgiaaquarium.org/">Visit Here</a>
        </div>`
    }

    else if (State === "HI") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Hawaii!</h2>
        <div class= "attraction-cards">
            <h3>Pearl Harbor National Memorial</h3>
            <p>Experience an important part of history at the Pearl Harbor National Memorial</p>
            <a href= "https://www.nps.gov/perl/index.htm">Visit Here</a>
        </div>`
    }

    else if (State === "ID") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Idaho!</h2>
        <div class= "attraction-cards">
            <h3>Craters of the Moon</h3>
            <p>Experience a bizarre landscape formed by lava at the Craters of the Moon</p>
            <a href= "https://www.nps.gov/crmo/index.htm">Visit Here</a>
        </div>`
    }

    else if (State === "IL") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Illinois!</h2>
        <div class= "attraction-cards">
            <h3>Chicago RiverWalk</h3>
            <p>Have a relaxing day shopping and having small adventures while at the Chicago RiverWalk</p>
            <a href= "https://www.chicago.gov/city/en/sites/chicagoriverwalk/home.html">Visit Here</a>
        </div>`
    }

    else if (State === "IN") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Indiana!</h2>
        <div class= "attraction-cards">
            <h3>The Children's Museum Indianapolis</h3>
            <p>Enjoy hands on learning with your children at the Children's Museum Indianapolis</p>
            <a href= "https://www.childrensmuseum.org/">Visit Here</a>
        </div>`
        
    }

    else if (State === "IA") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Iowa!</h2>
        <div class= "attraction-cards">
            <h3>Greater Des Moines Botanical Garden</h3>
            <p>Experience the beauty of a botanical Garden while in Iowa</p>
            <a href= "https://dmbotanicalgarden.com/">Visit Here</a>
        </div>`
    }

    else if (State === "KS") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Kansas!</h2>
        <div class= "attraction-cards">
            <h3>Kansas Speedway</h3>
            <p>Enjoy a relaxing yet exhilarating experience on the Kansas Speedway</p>
            <a href= "https://www.kansasspeedway.com/">Visit Here</a>
        </div> `
    }

    else if (State === "KY") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Kentucky</h2>
        <div class= "attraction-cards">
            <h3>National Corvette Museum</h3>
            <p>Explore the amazing cars at the National Corvette Museum</p>
            <a href= "https://www.corvettemuseum.org/">Visit Here</a>
        </div>`
    }

    else if (State === "LA") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Louisiana!</h2>
        <div class= "attraction-cards">
            <h3>French Market District</h3>
            <p>Spend a day shopping at the local French Market</p>
            <a href= "https://www.frenchmarket.org/shopping/">Visit Here</a>
        </div>`
    }

    else if (State === "ME") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Maine!</h2>
        <div class= "attraction-cards">
            <h3>Acadia National Park</h3>
            <p>Enjoy a day of nature hiking the trails of the Acadia National Park</p>
            <a href= "https://www.nps.gov/acad/index.htm">Visit Here</a>
        </div>`
    }

    else if (State === "MD") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Maryland!</h2>
        <div class= "attraction-cards">
            <h3>Harriet Tubman Underground Railroad</h3>
            <p> Enjoy a piece of history at the Harriet Tubman Underground Railroad Park</p>
            <a href= "https://dnr.maryland.gov/publiclands/Pages/eastern/tubman.aspx">Visit Here</a>
        </div>    `
    }

    else if (State === "MA") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Massachusetts!</h2>
        <div class= "attraction-cards">
            <h3>The Witch House of Salem</h3>
            <p>Experience the history of the witch trials at the Witch House of Salem</p>
            <a href= "https://www.thewitchhouse.org/history">Visit Here</a>
        </div>`
    }

    else if (State === "MI") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Michigan!</h2>
        <div class= "attraction-cards">
            <h3>Kitch-iti-kipi</h3>
            <p>See Michigan's largest natural fresh water spring</p>
            <a href= "https://www.michigan.gov/recsearch/parks/PalmsBook">Visit Here</a>
        </div> `
    }

    else if (State === "MN") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Minnesota!</h2>
        <div class= "attraction-cards">
            <h3>Minneapolis Sculpture Garden</h3>
            <p>Experience the unique sculptures at the Minneapolis Sculpture Garden</p>
            <a href= "https://www.walkerart.org/minneapolis-sculpture-garden/">Visit Here</a>
            </div>`
    }

    else if (State === "MS") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Mississippi!</h2>
        <div class = "attraction-cards">
            <h3>Train Tastic</h3>
            <p>Experience the worlds largest model train museum</p>
            <a href= "https://traintastic.com/?utm_source=GMB">Visit Here</a>
        </div>`

    }

    else if (State === "MO") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Missouri!</h2>
        <div class= "attraction-cards">
            <h3>Gateway Arch National Park</h3>
            <p>Enjoy seeing the Gateway National Park which commemorates President Jefferson</p>
            <a href= "https://www.nps.gov/jeff/index.htm">Visit Here</a>
        </div>`
    }

    else if (State === "MT") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Montana!</h2>
        <div class= "attraction-cards">
            <h3>Yellowstone National Park</h3>
            <p>Enjoy seeing the landscapes and local wild life of Montana at the Yellowstone National Park</p>
            <a href= "https://www.nps.gov/yell/index.htm">Visit Here</a>
        </div>`
    }

    else if (State === "NE") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Nebraska!</h2>
        <div class= "attraction-cards">
            <h3>Omahas Henry Doorly Zoo and Aquarium</h3>
            <p>Visit Omahas wonderful Zoo and Aquarium</p>
            <a href= "https://www.omahazoo.com/">Visit Here</a>
        </div>`
    }

    else if (State === "NV") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Nevada!</h2>
        <div class= "attraction-cards">
            <h3>The Neon Museum</h3>
            <p>Come see the bright lights at the Neon Museum in Nevada</p>
            <a href= "https://neonmuseum.org/">Visit Here</a>
        </div>`
    }

    else if (State === "NH") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore New Hampshire!</h2>
        <div class= "attraction-cards">
            <h3>Castle in the Clouds National Landmark</h3>
            <p>Explore the Magnificent beauty of the Castle in the Clouds</p>
            <a href= "https://www.castleintheclouds.org//?utm_source=GMB&utm_medium=Social&utm_campaign=Website&utm_term=&utm_content=Profile">Visit Here</a>
        </div>`
    }

    else if (State === "NJ") {
        availableAttractions.innerHTML= `
        <h2 class= "cards-header">Explore New Jersey!</h2>
        <div class= "attraction-cards">
            <h3>Six Flags</h3>
            <p>Come have a fun day riding rides at New Jersey's Six Flags Amusement Park</p>
            <a href= "https://www.sixflags.com/greatadventure?utm_source=googlebusinessprofile&utm_medium=organic&utm_campaign=Google+Business+Profile">Visit Here</a>
        </div> `
    }

    else if (State === "NM") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore New Mexico!</h2>
        <div class= "attraction-cards">
            <h3>White Sands National Park</h3>
            <p>Come explore the desert landscapes of New Mexico at the White Sands National Park</p>
            <a href= "https://www.nps.gov/whsa/index.htm">Visit Here</a>
        </div>`
    }

    else if (State === "NY") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore New York!</h2>
        <div class= "attraction-cards">
            <h3>Central Park</h3>
            <p>Come experience the timeless and romanticized Central Park</p>
            <a href= "https://www.centralparknyc.org/">Visit Here</a>
        </div>`
    }

    else if (State === "NC") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header"> Explore North Carolina!</h2>
        <div class= "attraction-cards">
            <h3>Biltmore Estates</h3>
            <p>Enjoy the elegance of Biltmore Estates by staying at the large estate house, visiting the winery, and exploring the gardens</p>
            <a href= "https://www.biltmore.com/">Visit Here</a>
        </div>`
    }

    else if (State === "ND") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore North Dakota!</h2>
        <div class= "attraction-cards">
            <h3>Enchanted Highway</h3>
            <p>Experience the long stretch of the Enchanted Highway in North Dakota</p>
            <a href= "https://www.ndtourism.com/regent/attractions-entertainment/family-fun/enchanted-highway">Visit Here</a>
        </div>`
    }

    else if (State === "OH") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Ohio!</h2>
        <div class= "attraction-cards">
            <h3>Hocking Hills State Park</h3>
            <p>Come experience the beauty of Ohio's sandstone gorges, waterfalls, and caves at Hocking Hills State Park.</p>
            <a href= "https://ohiodnr.gov/go-and-do/plan-a-visit/find-a-property/hocking-hills-state-park">Visit Here</a>
        </div>`
    }

    else if (State === "OK") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Oklahoma!</h2>
        <div class= "attraction-cards">
            <h3>National Cowboy and Western Heritage Museum</h3>
            <p>Discover the Western lifestyle and history at the National Cowboy and Western Heritage Museum</p>
            <a href= "https://nationalcowboymuseum.org/">Visit Here</a>
        </div>`
    }

    else if (State === "OR") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Oregon!</h2>
        <div class= "attraction-cards">
            <h3>Crater Lake National Park</h3>
            <p>Experience the purity of this national lake surrounded by mountains</p>
            <a href= "https://www.nps.gov/crla/index.htm">Visit Here</a>
        </div>`
    }

    else if (State === "PA") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Pennsylvania!</h2>
        <div class= "attraction-cards">
            <h3>Hershey Park</h3>
            <p>Enjoy a day at the Hershey Park Amusement Park with rides, treats, and good memories</p>
            <a href= "https://www.hersheypark.com/">Visit Here</a>
        </div>`
    }

    else if (State === "RI") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Rhode Island!</h2>
        <div class= "attraction-cards">
            <h3>Roger Williams Park Zoo and Carousel Village</h3>
            <p>Enjoy a calm day with your kids at the Roger Williams Park Zoo and Carousel Village</p>
            <a href= "https://www.rwpzoo.org/">Visit Here</a>
        </div>`
    }

    else if (State === "SC") {
        availableAttractions.innerHTML =`
        <h2 class= "cards-header">Explore South Carolina!</h2>
        <div class= "attraction-cards">
            <h3>Atalaya Castle</h3>
            <p>Explore the unforgettable atmosphere of the Atalaya Castle in South Carolina</p>
            <a href= "https://www.atalayacastle.com/>Visit Here</a>
        </div>`
    }

    else if (State === "SD") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore South Dakota!</h2>
        <div class= "attraction-cards">
            <h3>Mount Rushmore National Park</h3>
            <p>See the majestic figures of past president's that are carved into the mountains</p>
            <a href= "https://www.nps.gov/moru/index.htm">Visit Here</a>
        </div>`
    }

    else if (State === "TN") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Tennessee!</h2>
        <div class= "attraction-cards">
            <h3>Graceland</h3>
            <p>Come explore the home of the famous singer Elvis Presley</p>
            <a href= "https://www.graceland.com/">Visit Here</a>
        </div> `
    }

    else if (State === "TX") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Texas!</h2>
        <div class= "attraction-cards">
            <h3>The Alamo</h3>
            <p>Experience an important part of history for the State of Texas at the Alamo</p>
            <a href= "https://www.thealamo.org/">Visit Here</a>
        </div>`
    }

    else if (State === "UT") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Utah!</h2>
        <div class= "attraction-cards">
            <h3>Arches National Park</h3>
            <p>Come explore the incredible rock formations at the Arches National Park in Utah</p>
            <a href= "https://www.nps.gov/arch/index.htm">Visit Here</a>
        </div>`
    }

    else if (State === "VT") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Vermont!</h2>
        <div class= "attraction-cards">
            <h3>Shelburne Museum</h3>
            <p>Come Experience American art and design at the Shelburne Museum</p>
            <a href= "https://shelburnemuseum.org/current/">Visit Here</a>
        </div>`
    }

    else if (State === "VA") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Virginia!</h2>
        <div class= "attraction-cards">
            <h3>Luray Caverns</h3>
            <p>Explore the largest cavern systems in the Eastern United States</p>
            <a href= "https://luraycaverns.com/">Visit Here</a>
        </div>`
    }

    else if (State === "WA") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Washington!</h2>
        <div class= "attraction-cards">
            <h3>Space Needle</h3>
            <p>Enjoy the scenery from the top of the well known Seattle Space Needle in Washington</p>
            <a href= "https://www.spaceneedle.com/">Visit Here</a>
        </div>`
    }

    else if (State === "WV") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore West Virginia!</h2>
        <div class= "attraction-cards">
            <h3>Black Water Falls State Park</h3>
            <p>Experience the beautiful amber colored waterfalls at the Black Water Falls State Park</p>
            <a href= "https://wvstateparks.com/parks/blackwater-falls-state-park/">Visit Here</a>
        </div>`
    }

    else if (State === "WI") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Wisconsin!</h2>
        <div class= "attraction-cards">
            <h3>Harley-Davidson Museum</h3>
            <p>Experience the history of Harley-Davidson at the Harley-Davidson Museum</p>
            <a href= "https://www.harley-davidson.com/us/en/experiences/museum.html">Visit Here</a>
        </div> `
    }

    else if (State === "WY") {
        availableAttractions.innerHTML = `
        <h2 class= "cards-header">Explore Wyoming!</h2>
        <div class= "attraction-cards">
            <h3>Yellowstone National Park</h3>
            <p>Experience the famous old faithful geyser at the yellowstone National Park</p>
            <a href= "https://www.nps.gov/yell/planyourvisit/exploreoldfaithful.htm">Visit Here</a>
        </div>`
    }


}
)