var wms_layers = [];

var lyr_lycee_2022_georeftif_0 = new ol.layer.Image({
        opacity: 1,
        
    title: 'lycee_2022_georef.tif<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/lycee_2022_georeftif_0.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [541793.240792, 5450755.857027, 544052.580204, 5452549.290022]
        })
    });
var format_point_coute_1 = new ol.format.GeoJSON();
var features_point_coute_1 = format_point_coute_1.readFeatures(json_point_coute_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_point_coute_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_point_coute_1.addFeatures(features_point_coute_1);
var lyr_point_coute_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_point_coute_1, 
                style: style_point_coute_1,
                popuplayertitle: 'point_écoute',
                interactive: true,
                title: '<img src="styles/legend/point_coute_1.png" /> point_écoute'
            });
var format_point_oiseaux_l93_2 = new ol.format.GeoJSON();
var features_point_oiseaux_l93_2 = format_point_oiseaux_l93_2.readFeatures(json_point_oiseaux_l93_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_point_oiseaux_l93_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_point_oiseaux_l93_2.addFeatures(features_point_oiseaux_l93_2);
var lyr_point_oiseaux_l93_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_point_oiseaux_l93_2, 
                style: style_point_oiseaux_l93_2,
                popuplayertitle: 'point_oiseaux_l93',
                interactive: true,
                title: '<img src="styles/legend/point_oiseaux_l93_2.png" /> point_oiseaux_l93'
            });
var format_parcours_3 = new ol.format.GeoJSON();
var features_parcours_3 = format_parcours_3.readFeatures(json_parcours_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_parcours_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parcours_3.addFeatures(features_parcours_3);
var lyr_parcours_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parcours_3, 
                style: style_parcours_3,
                popuplayertitle: 'parcours',
                interactive: true,
                title: '<img src="styles/legend/parcours_3.png" /> parcours'
            });

lyr_lycee_2022_georeftif_0.setVisible(true);lyr_point_coute_1.setVisible(true);lyr_point_oiseaux_l93_2.setVisible(true);lyr_parcours_3.setVisible(true);
var layersList = [lyr_lycee_2022_georeftif_0,lyr_point_coute_1,lyr_point_oiseaux_l93_2,lyr_parcours_3];
lyr_point_coute_1.set('fieldAliases', {'numéro': 'numéro', });
lyr_point_oiseaux_l93_2.set('fieldAliases', {'nom_oiseau': 'nom_oiseau', 'nombre': 'nombre', 'type_cont': 'type_cont', });
lyr_parcours_3.set('fieldAliases', {'name': 'name', 'cmt': 'cmt', 'desc': 'desc', 'src': 'src', 'link1_href': 'link1_href', 'link1_text': 'link1_text', 'link1_type': 'link1_type', 'link2_href': 'link2_href', 'link2_text': 'link2_text', 'link2_type': 'link2_type', 'number': 'number', 'type': 'type', });
lyr_point_coute_1.set('fieldImages', {'numéro': 'Range', });
lyr_point_oiseaux_l93_2.set('fieldImages', {'nom_oiseau': 'TextEdit', 'nombre': 'Range', 'type_cont': 'TextEdit', });
lyr_parcours_3.set('fieldImages', {'name': 'TextEdit', 'cmt': 'TextEdit', 'desc': 'TextEdit', 'src': 'TextEdit', 'link1_href': 'TextEdit', 'link1_text': 'TextEdit', 'link1_type': 'TextEdit', 'link2_href': 'TextEdit', 'link2_text': 'TextEdit', 'link2_type': 'TextEdit', 'number': 'TextEdit', 'type': 'TextEdit', });
lyr_point_coute_1.set('fieldLabels', {'numéro': 'no label', });
lyr_point_oiseaux_l93_2.set('fieldLabels', {'nom_oiseau': 'no label', 'nombre': 'no label', 'type_cont': 'no label', });
lyr_parcours_3.set('fieldLabels', {'name': 'no label', 'cmt': 'no label', 'desc': 'no label', 'src': 'no label', 'link1_href': 'no label', 'link1_text': 'no label', 'link1_type': 'no label', 'link2_href': 'no label', 'link2_text': 'no label', 'link2_type': 'no label', 'number': 'no label', 'type': 'no label', });
lyr_parcours_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});