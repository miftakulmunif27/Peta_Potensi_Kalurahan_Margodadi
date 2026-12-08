var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Kalurahan_1 = new ol.format.GeoJSON();
var features_Kalurahan_1 = format_Kalurahan_1.readFeatures(json_Kalurahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kalurahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kalurahan_1.addFeatures(features_Kalurahan_1);
var lyr_Kalurahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kalurahan_1, 
                style: style_Kalurahan_1,
                popuplayertitle: 'Kalurahan',
                interactive: true,
                title: '<img src="styles/legend/Kalurahan_1.png" /> Kalurahan'
            });
var format_Padukuhan_2 = new ol.format.GeoJSON();
var features_Padukuhan_2 = format_Padukuhan_2.readFeatures(json_Padukuhan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Padukuhan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Padukuhan_2.addFeatures(features_Padukuhan_2);
var lyr_Padukuhan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Padukuhan_2, 
                style: style_Padukuhan_2,
                popuplayertitle: 'Padukuhan',
                interactive: true,
                title: '<img src="styles/legend/Padukuhan_2.png" /> Padukuhan'
            });
var format_PotensiPertanian_3 = new ol.format.GeoJSON();
var features_PotensiPertanian_3 = format_PotensiPertanian_3.readFeatures(json_PotensiPertanian_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PotensiPertanian_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PotensiPertanian_3.addFeatures(features_PotensiPertanian_3);
var lyr_PotensiPertanian_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PotensiPertanian_3, 
                style: style_PotensiPertanian_3,
                popuplayertitle: 'Potensi Pertanian',
                interactive: true,
                title: '<img src="styles/legend/PotensiPertanian_3.png" /> Potensi Pertanian'
            });
var format_BatasPadukuhan_4 = new ol.format.GeoJSON();
var features_BatasPadukuhan_4 = format_BatasPadukuhan_4.readFeatures(json_BatasPadukuhan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasPadukuhan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasPadukuhan_4.addFeatures(features_BatasPadukuhan_4);
var lyr_BatasPadukuhan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasPadukuhan_4, 
                style: style_BatasPadukuhan_4,
                popuplayertitle: 'Batas Padukuhan',
                interactive: true,
                title: '<img src="styles/legend/BatasPadukuhan_4.png" /> Batas Padukuhan'
            });
var format_BatasKalurahan_5 = new ol.format.GeoJSON();
var features_BatasKalurahan_5 = format_BatasKalurahan_5.readFeatures(json_BatasKalurahan_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKalurahan_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKalurahan_5.addFeatures(features_BatasKalurahan_5);
var lyr_BatasKalurahan_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKalurahan_5, 
                style: style_BatasKalurahan_5,
                popuplayertitle: 'Batas Kalurahan',
                interactive: true,
                title: '<img src="styles/legend/BatasKalurahan_5.png" /> Batas Kalurahan'
            });
var format_PotensiDesa_6 = new ol.format.GeoJSON();
var features_PotensiDesa_6 = format_PotensiDesa_6.readFeatures(json_PotensiDesa_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PotensiDesa_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PotensiDesa_6.addFeatures(features_PotensiDesa_6);
var lyr_PotensiDesa_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PotensiDesa_6, 
                style: style_PotensiDesa_6,
                popuplayertitle: 'Potensi Desa',
                interactive: true,
    title: 'Potensi Desa<br />\
    <img src="styles/legend/PotensiDesa_6_0.png" /> Benteng Unik Sleman<br />\
    <img src="styles/legend/PotensiDesa_6_1.png" /> Desa Wisata Grogol<br />\
    <img src="styles/legend/PotensiDesa_6_2.png" /> Desa Wisata Gunung Ngampon<br />\
    <img src="styles/legend/PotensiDesa_6_3.png" /> Gedung Olahraga<br />\
    <img src="styles/legend/PotensiDesa_6_4.png" /> Gugur Gunung Camping Ground<br />\
    <img src="styles/legend/PotensiDesa_6_5.png" /> Industri Batu Bata dan Genteng<br />\
    <img src="styles/legend/PotensiDesa_6_6.png" /> Industri Kardus<br />\
    <img src="styles/legend/PotensiDesa_6_7.png" /> Industri Susu Kambing Etawa<br />\
    <img src="styles/legend/PotensiDesa_6_8.png" /> Kebun Buah<br />\
    <img src="styles/legend/PotensiDesa_6_9.png" /> Koperasi<br />\
    <img src="styles/legend/PotensiDesa_6_10.png" /> Kuliner Bebek<br />\
    <img src="styles/legend/PotensiDesa_6_11.png" /> Lapangan Voli<br />\
    <img src="styles/legend/PotensiDesa_6_12.png" /> Mata Air "Tuk Sibedug"<br />\
    <img src="styles/legend/PotensiDesa_6_13.png" /> Pemancingan Nila<br />\
    <img src="styles/legend/PotensiDesa_6_14.png" /> Perikanan Campuran<br />\
    <img src="styles/legend/PotensiDesa_6_15.png" /> Perikanan Lele<br />\
    <img src="styles/legend/PotensiDesa_6_16.png" /> Perikanan Nila<br />\
    <img src="styles/legend/PotensiDesa_6_17.png" /> Perternakan Sapi<br />\
    <img src="styles/legend/PotensiDesa_6_18.png" /> Peternakan Campuran<br />\
    <img src="styles/legend/PotensiDesa_6_19.png" /> Peternakan Kambing<br />\
    <img src="styles/legend/PotensiDesa_6_20.png" /> Peternakan Sapi<br />\
    <img src="styles/legend/PotensiDesa_6_21.png" /> Peyek Kacang Bu Hardi<br />\
    <img src="styles/legend/PotensiDesa_6_22.png" /> Pura "Sri Gading"<br />\
    <img src="styles/legend/PotensiDesa_6_23.png" /> Sanggar Seni Brahmanten<br />\
    <img src="styles/legend/PotensiDesa_6_24.png" /> SPPG<br />\
    <img src="styles/legend/PotensiDesa_6_25.png" /> UMKM<br />\
    <img src="styles/legend/PotensiDesa_6_26.png" /> Usaha Keripik<br />\
    <img src="styles/legend/PotensiDesa_6_27.png" /> Wisata Outbond<br />\
    <img src="styles/legend/PotensiDesa_6_28.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Kalurahan_1.setVisible(true);lyr_Padukuhan_2.setVisible(true);lyr_PotensiPertanian_3.setVisible(true);lyr_BatasPadukuhan_4.setVisible(true);lyr_BatasKalurahan_5.setVisible(true);lyr_PotensiDesa_6.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Kalurahan_1,lyr_Padukuhan_2,lyr_PotensiPertanian_3,lyr_BatasPadukuhan_4,lyr_BatasKalurahan_5,lyr_PotensiDesa_6];
lyr_Kalurahan_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'Kapanewon', 'WADMKD': 'Kalurahan', 'WADMKK': 'Kabupaten', 'WADMPR': 'Provinsi', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'Status': 'Status', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Padukuhan_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'Kalurahan', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'Status': 'Status', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'PADUKUHAN': 'Padukuhan', });
lyr_PotensiPertanian_3.set('fieldAliases', {'Dusun': 'Padukuhan', 'Id': 'Id', 'Luas_M2': 'Luas (M2)', 'Panen_1X': 'Hasil Sekali Panen (Ton)', 'Panen_Thn': 'Hasil Panen Setahun (Ton)', 'Tanaman': 'Tanaman', });
lyr_BatasPadukuhan_4.set('fieldAliases', {'FID_Margod': 'FID_Margod', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'Status': 'Status', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'PADUKUHAN': 'PADUKUHAN', });
lyr_BatasKalurahan_5.set('fieldAliases', {'FID_Nama_K': 'FID_Nama_K', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'REMARK': 'REMARK', });
lyr_PotensiDesa_6.set('fieldAliases', {'Timestamp': 'Timestamp', 'NAMOBJ': 'Potensi Desa', 'X': 'Koordinat X', 'Y': 'Koordinat Y', 'Foto_Lokas': 'Foto Lokasi', 'Lokasi_Dus': 'Padukuhan', 'Potensi_Ha': 'Potensi Hasil', 'REMARK': 'Kelas', });
lyr_Kalurahan_1.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'METADATA': 'Hidden', 'SRS_ID': 'Hidden', 'KDBBPS': 'Hidden', 'KDCBPS': 'Hidden', 'KDCPUM': 'Hidden', 'KDEBPS': 'Hidden', 'KDEPUM': 'Hidden', 'KDPBPS': 'Hidden', 'KDPKAB': 'Hidden', 'KDPPUM': 'Hidden', 'LUASWH': 'TextEdit', 'TIPADM': 'Hidden', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'Hidden', 'WIADKK': 'Hidden', 'WIADPR': 'Hidden', 'WIADKD': 'Hidden', 'UUPP': 'Hidden', 'Status': 'Hidden', 'SHAPE_Leng': 'Hidden', 'SHAPE_Area': 'Hidden', });
lyr_Padukuhan_2.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'METADATA': 'Hidden', 'SRS_ID': 'Hidden', 'KDBBPS': 'Hidden', 'KDCBPS': 'Hidden', 'KDCPUM': 'Hidden', 'KDEBPS': 'Hidden', 'KDEPUM': 'Hidden', 'KDPBPS': 'Hidden', 'KDPKAB': 'Hidden', 'KDPPUM': 'Hidden', 'LUASWH': 'Hidden', 'TIPADM': 'Hidden', 'WADMKC': 'Hidden', 'WADMKD': 'TextEdit', 'WADMKK': 'Hidden', 'WADMPR': 'Hidden', 'WIADKC': 'Hidden', 'WIADKK': 'Hidden', 'WIADPR': 'Hidden', 'WIADKD': 'Hidden', 'UUPP': 'Hidden', 'Status': 'Hidden', 'SHAPE_Leng': 'Hidden', 'SHAPE_Area': 'Hidden', 'PADUKUHAN': 'TextEdit', });
lyr_PotensiPertanian_3.set('fieldImages', {'Dusun': 'TextEdit', 'Id': 'Hidden', 'Luas_M2': 'TextEdit', 'Panen_1X': 'TextEdit', 'Panen_Thn': 'TextEdit', 'Tanaman': 'TextEdit', });
lyr_BatasPadukuhan_4.set('fieldImages', {'FID_Margod': 'Hidden', 'OBJECTID': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'METADATA': 'Hidden', 'SRS_ID': 'Hidden', 'KDBBPS': 'Hidden', 'KDCBPS': 'Hidden', 'KDCPUM': 'Hidden', 'KDEBPS': 'Hidden', 'KDEPUM': 'Hidden', 'KDPBPS': 'Hidden', 'KDPKAB': 'Hidden', 'KDPPUM': 'Hidden', 'LUASWH': 'Hidden', 'TIPADM': 'Hidden', 'WADMKC': 'Hidden', 'WADMKD': 'Hidden', 'WADMKK': 'Hidden', 'WADMPR': 'Hidden', 'WIADKC': 'Hidden', 'WIADKK': 'Hidden', 'WIADPR': 'Hidden', 'WIADKD': 'Hidden', 'UUPP': 'Hidden', 'Status': 'Hidden', 'SHAPE_Leng': 'Hidden', 'SHAPE_Area': 'Hidden', 'PADUKUHAN': 'Hidden', });
lyr_BatasKalurahan_5.set('fieldImages', {'FID_Nama_K': 'Hidden', 'OBJECTID': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'WADMKC': 'Hidden', 'WADMKD': 'Hidden', 'WADMKK': 'Hidden', 'WADMPR': 'Hidden', 'REMARK': 'Hidden', });
lyr_PotensiDesa_6.set('fieldImages', {'Timestamp': 'DateTime', 'NAMOBJ': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Foto_Lokas': 'TextEdit', 'Lokasi_Dus': 'TextEdit', 'Potensi_Ha': 'TextEdit', 'REMARK': 'TextEdit', });
lyr_Kalurahan_1.set('fieldLabels', {'LUASWH': 'inline label - visible with data', 'WADMKC': 'inline label - visible with data', 'WADMKD': 'inline label - visible with data', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', });
lyr_Padukuhan_2.set('fieldLabels', {'WADMKD': 'inline label - visible with data', 'PADUKUHAN': 'inline label - visible with data', });
lyr_PotensiPertanian_3.set('fieldLabels', {'Dusun': 'inline label - visible with data', 'Luas_M2': 'inline label - visible with data', 'Panen_1X': 'inline label - visible with data', 'Panen_Thn': 'inline label - visible with data', 'Tanaman': 'inline label - visible with data', });
lyr_BatasPadukuhan_4.set('fieldLabels', {});
lyr_BatasKalurahan_5.set('fieldLabels', {});
lyr_PotensiDesa_6.set('fieldLabels', {'Timestamp': 'no label', 'NAMOBJ': 'inline label - visible with data', 'X': 'inline label - visible with data', 'Y': 'inline label - visible with data', 'Foto_Lokas': 'inline label - visible with data', 'Lokasi_Dus': 'inline label - visible with data', 'Potensi_Ha': 'inline label - visible with data', 'REMARK': 'inline label - visible with data', });
lyr_PotensiDesa_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});