var suhu_dht22_titik1 = "";
var suhu_dht22_titik2 = "";
var suhu_dht22_titik3 = "";
var suhu_dht22_titik4 = "";

var kelembaban_dht22_titik1 = "...";
var kelembaban_dht22_titik2 = "...";
var kelembaban_dht22_titik3 = "...";
var kelembaban_dht22_titik4 = "...";
function fetchData() {
  var apiUrl =
    "https://api.thingspeak.com/channels/3213575/feeds/last.json?timezone=Asia%2FJakarta&api_key=HGF0GX80XFLQ7CY0";

  fetch(apiUrl)
    .then((response) => response.json())
    .then((data) => {
      console.log("Response JSON:", data);

      suhu_dht22_titik1 = parseFloat(data.field4).toFixed(2);
      kelembaban_dht22_titik1 = parseFloat(data.field3).toFixed(2);
    })
    .catch((error) => console.error("Error fetching data:", error));

  var apiUrl2 =
    "https://api.thingspeak.com/channels/3213576/feeds/last.json?timezone=Asia%2FJakarta&api_key=VZ2GERKJ72RSFZ85";

  fetch(apiUrl2)
    .then((response) => response.json())
    .then((data) => {
      console.log("Response JSON:", data);

      suhu_dht22_titik2 = parseFloat(data.field4).toFixed(2);
      kelembaban_dht22_titik2 = parseFloat(data.field3).toFixed(2);
    })
    .catch((error) => console.error("Error fetching data:", error));

  var apiUrl3 =
    "https://api.thingspeak.com/channels/3213577/feeds/last.json?timezone=Asia%2FJakarta&api_key=8714MY73A9Q3VVWO";

  fetch(apiUrl3)
    .then((response2) => response2.json())
    .then((data2) => {
      console.log("Response JSON:", data2);

      suhu_dht22_titik3 = parseFloat(data2.field4).toFixed(2);
      kelembaban_dht22_titik3 = parseFloat(data2.field3).toFixed(2);
    })
    .catch((error) => console.error("Error fetching data:", error));

  var apiUrl4 =
    "https://api.thingspeak.com/channels/3213579/feeds/last.json?timezone=Asia%2FJakarta&api_key=YVOBARKZN3CDAT2M";

  fetch(apiUrl4)
    .then((response2) => response2.json())
    .then((data2) => {
      console.log("Response JSON:", data2);

      suhu_dht22_titik4 = parseFloat(data2.field4).toFixed(2);
      kelembaban_dht22_titik4 = parseFloat(data2.field3).toFixed(2);
    })
    .catch((error) => console.error("Error fetching data:", error));
}

setInterval(fetchData, 5000);

var json_Radius_Pemantauan_3 = {
  type: "FeatureCollection",
  name: "Radius_Pemantauan_3",
  crs: { type: "name", properties: { name: "urn:ogc:def:crs:OGC:1.3:CRS84" } },
  features: [
    {
      type: "Feature",
      properties: {
        NAMOBJ: "Titik 1",
        HubDist: 2.97672,
        path: "C:\\SEMESTER 5 CIK\\SIG TA\\result\\Titik Pantau 1.shp",
        Suhu: suhu_dht22_titik1,
        Kelembaban: kelembaban_dht22_titik1,
        xcoord: 110.81311,
        ycoord: -7.55441,
        Foto: "<img src='Foto/Foto 1.png' width='200px' height='auto'>",
      },
      geometry: {
        type: "MultiPolygon",
        coordinates: [
          [
            [
              [110.815359981519791, -7.554375500929442],
              [110.81525896809687, -7.55507217767279],
              [110.81494715727537, -7.555703608211564],
              [110.814455070018326, -7.556207983796515],
              [110.813830874443013, -7.556535932140814],
              [110.81313567110027, -7.556655350510702],
              [110.812437512050195, -7.556554548495383],
              [110.811804739179848, -7.556243392692902],
              [110.811299293958953, -7.555752341130169],
              [110.81097065369886, -7.555129461845903],
              [110.810850988058732, -7.554435727468861],
              [110.810952010032182, -7.55373904646174],
              [110.81126382967021, -7.55310761542093],
              [110.811755922642149, -7.552603243287439],
              [110.812380118647866, -7.55227530102976],
              [110.813075316972117, -7.552155889056759],
              [110.813773467471663, -7.552256695335854],
              [110.814406231525496, -7.552567851640368],
              [110.814911671031481, -7.553058899751639],
              [110.815240310861171, -7.553681772949289],
              [110.815359981519791, -7.554375500929442],
            ],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: {
        NAMOBJ: "Titik 2",
        HubDist: 4.36172,
        path: "C:\\SEMESTER 5 CIK\\SIG TA\\result\\Titik Pantau 2.shp",
        Suhu: suhu_dht22_titik2,
        Kelembaban: kelembaban_dht22_titik2,
        xcoord: 110.80995,
        ycoord: -7.56446,
        Foto: "<img src='Foto/Foto 2.jpeg' width='200px' height='auto'>",
      },
      geometry: {
        type: "MultiPolygon",
        coordinates: [
          [
            [
              [110.812201917683353, -7.564426372354284],
              [110.812100908584171, -7.565123053858039],
              [110.811789095310445, -7.565754490991623],
              [110.811296999064737, -7.566258874359451],
              [110.810672788844528, -7.566586830912175],
              [110.809977566635325, -7.566706257112238],
              [110.809279386345494, -7.566605461782536],
              [110.808646591942392, -7.566294310867295],
              [110.808141127004049, -7.565803261915805],
              [110.807812470771538, -7.565180382711863],
              [110.807692794466419, -7.564486645876665],
              [110.807793812124771, -7.563789960113357],
              [110.808105634218791, -7.563158522483289],
              [110.808597736176864, -7.562654142571689],
              [110.809221946819576, -7.562326192107743],
              [110.809917164000041, -7.562206772303303],
              [110.810615335730702, -7.562307571892558],
              [110.811248121313525, -7.562618723304281],
              [110.811753580539488, -7.563109768799542],
              [110.812082236349497, -7.563732641914708],
              [110.812201917683353, -7.564426372354284],
            ],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: {
        NAMOBJ: "Titik 3",
        HubDist: 4.61381,
        path: "C:\\SEMESTER 5 CIK\\SIG TA\\result\\Titik Pantau 3.shp",
        Suhu: suhu_dht22_titik3,
        Kelembaban: kelembaban_dht22_titik3,
        xcoord: 110.81795,
        ycoord: -7.55349,
        Foto: "<img src='Foto/Foto 3.jpeg' width='200px' height='auto'>",
      },
      geometry: {
        type: "MultiPolygon",
        coordinates: [
          [
            [
              [110.82019958860127, -7.553461448703895],
              [110.820098582961123, -7.554158120499163],
              [110.819786781536862, -7.554789548665713],
              [110.819294704371188, -7.555293924686968],
              [110.818670518592882, -7.555621876233471],
              [110.817975323793206, -7.555741300257699],
              [110.817277171195613, -7.555640505794769],
              [110.816644402055616, -7.555329358702805],
              [110.816138957478202, -7.554838316155617],
              [110.815810314712408, -7.554215445309334],
              [110.815690643663316, -7.553521717967055],
              [110.815791657854334, -7.552825041903461],
              [110.816103468098206, -7.552193613231685],
              [110.816595550983436, -7.551689240661285],
              [110.817219737196552, -7.551361295203606],
              [110.817914926980251, -7.551241877580448],
              [110.818613071026959, -7.551342676311703],
              [110.819245831347359, -7.55165382390889],
              [110.819751270205217, -7.552144863005226],
              [110.820079912536173, -7.552767727762681],
              [110.82019958860127, -7.553461448703895],
            ],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: {
        NAMOBJ: "Titik 4",
        HubDist: 5.26757,
        path: "C:\\SEMESTER 5 CIK\\SIG TA\\result\\Titik Pantau 4.shp",
        Suhu: suhu_dht22_titik4,
        Kelembaban: kelembaban_dht22_titik4,
        xcoord: 110.79927,
        ycoord: -7.56373,
        Foto: "<img src='Foto/Foto 4.png' width='200px' height='auto'>",
      },
      geometry: {
        type: "MultiPolygon",
        coordinates: [
          [
            [
              [110.801520556655404, -7.563697679657079],
              [110.801419527626464, -7.56439437160711],
              [110.801107692531474, -7.565025812475841],
              [110.800615574710193, -7.565530192501203],
              [110.799991345273568, -7.565858138961027],
              [110.799296108089322, -7.565977549306556],
              [110.79859791853211, -7.565876733914014],
              [110.797965121475968, -7.565565560692887],
              [110.797459660757411, -7.565074489376785],
              [110.797131015202993, -7.564451589938713],
              [110.797011354987831, -7.563757836979684],
              [110.797112392572572, -7.563061140779784],
              [110.797424236479372, -7.5624296994206],
              [110.797916360002631, -7.561925322851531],
              [110.798540589853445, -7.561597382474566],
              [110.799235822005883, -7.561477978515007],
              [110.799934003007294, -7.561578798157417],
              [110.800566791251654, -7.561889971868997],
              [110.80107224626822, -7.562381039728805],
              [110.801400891408449, -7.56300393308402],
              [110.801520556655404, -7.563697679657079],
            ],
          ],
        ],
      },
    },
  ],
};

function updateGeoJSON() {
  json_Radius_Pemantauan_3.features[0].properties.Suhu = suhu_dht22_titik1;
  json_Radius_Pemantauan_3.features[1].properties.Suhu = suhu_dht22_titik2;
  json_Radius_Pemantauan_3.features[2].properties.Suhu = suhu_dht22_titik3;
  json_Radius_Pemantauan_3.features[3].properties.Suhu = suhu_dht22_titik4;

  json_Radius_Pemantauan_3.features[0].properties.Kelembaban =
    kelembaban_dht22_titik1;
  json_Radius_Pemantauan_3.features[1].properties.Kelembaban =
    kelembaban_dht22_titik2;
  json_Radius_Pemantauan_3.features[2].properties.Kelembaban =
    kelembaban_dht22_titik3;
  json_Radius_Pemantauan_3.features[3].properties.Kelembaban =
    kelembaban_dht22_titik4;
}

function logJson() {
  updateGeoJSON();
  console.log("===============d=================");
  console.log(json_Radius_Pemantauan_3.features[0].properties.Suhu);
  console.log("===========================a=====");
}

setInterval(logJson, 5000);
