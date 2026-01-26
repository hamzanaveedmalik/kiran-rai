'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "fbe60c1534f5144328646f0a17f4bfa0",
".vercel/project.json": "7e7e88ec0cdeccde2a51697c34ba9e59",
".vercel/README.txt": "2b13c79d37d6ed82a3255b83b6815034",
"version.json": "3906fc5d38199c243ab81a45fee32c66",
"index.html": "34895f9cdbb9abbb2591e2a26d8d8eba",
"/": "34895f9cdbb9abbb2591e2a26d8d8eba",
"vercel.json": "bd5a2935842077aad2c47350caf36454",
"main.dart.js": "2b9d478410ed47ecd9682c15aacf9a3d",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"icons/logo-aerium-1.png": "c9c1749b275f61ebc563d6596ccf2569",
"icons/logo-aerium-2.png": "58b131c1e81194452cb702693c040a92",
"manifest.json": "4e0767600837ae2c3af57f2ca27ff4bb",
"assets/NOTICES": "8aab87926728b762d234b6f4702aa7c6",
"assets/FontManifest.json": "eb896e5a537fa2a3886e0ed6ecd5f38a",
"assets/AssetManifest.bin.json": "cf4a5ecbc268a54319133d643552ad2f",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "5f72d664707e4d711a1c0c240912cd50",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Free-Regular-400.otf": "b2703f18eee8303425a5342dba6958db",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Brands-Regular-400.otf": "799dceed883907066985f9dc5aed543c",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Free-Solid-900.otf": "c269b435ad120b4fe6f850b94edc7b9d",
"assets/packages/flutter_feather_icons/fonts/feather.ttf": "40469726c5ed792185741388e68dd9e8",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"assets/AssetManifest.bin": "2097d6a7f0aa073adc2b9d052ae1c3e1",
"assets/fonts/MaterialIcons-Regular.otf": "c44f688a1e6c9db5c2bd64b1cded6ce9",
"assets/assets/screenshots/8.jpg": "95799f71c9817f376085c3898b75d287",
"assets/assets/screenshots/9.jpg": "e727c315acf66548049c51eb6c6bbc9e",
"assets/assets/screenshots/5.gif": "63b922b2439e4b9d8c82cb0d70d49b29",
"assets/assets/screenshots/6.gif": "73e6970dd99c11e67c4ef508b6375487",
"assets/assets/screenshots/3.gif": "045c76d00225ca68992c0dfdeca8d667",
"assets/assets/screenshots/11.jpg": "865a19485fc0879161062afd25ce23bf",
"assets/assets/screenshots/10.jpg": "ee1b6eee2d5df5a5bfdcb686266b75a0",
"assets/assets/screenshots/4.jpg": "f114c609432d9115658f5477900f66a7",
"assets/assets/screenshots/7.jpg": "2a56579d6ae3958c6ef6e14285d436dd",
"assets/assets/screenshots/2.jpg": "e16664ace87aa12b2266e6f8127ca05f",
"assets/assets/screenshots/1.jpg": "396c571e13c03fa3ddd14f13c601b8ad",
"assets/assets/screenshots/0.jpg": "d7a4be69fcea5718ce8fdaa844ce0988",
"assets/assets/KR-Resume.pdf": "bcfa5f794c68231d57fa774e49fd8e53",
"assets/assets/images/ios-down-arrow.png": "fa4679d2972f1d11355142a60ed34ede",
"assets/assets/images/DAVID_COBBINA_CV.pdf": "0516a6d443027d43295e07518ea5c67a",
"assets/assets/images/balandor.png": "d841be87ebb84bd1bf68f6b89bda087b",
"assets/assets/images/down-arrow.png": "4393cd5feeb20fb468c7eb223d1bbd06",
"assets/assets/images/david-cobbina-cv.pdf": "056eac309f96f0152447de93b0d9f6ab",
"assets/assets/images/associate_android_dev.png": "496dc53d08eec0434eeeae9887955ec8",
"assets/assets/images/kiran-rai.jpeg": "65c66ae445af42af151d07f390462ce8",
"assets/assets/images/image1.jpeg": "a09660e9dabc8e32d633a5b57ab960d1",
"assets/assets/images/cloud_developer_cert.png": "1ca2e8a34f3acd90d81a67673b3b42be",
"assets/assets/images/data_science_cert.png": "1364c23105bfbb8c9197f7ad1f9dd245",
"assets/assets/images/projects/aerium-v1/portfolio_cover.png": "f88a8b8146f026b37b5a8e0d6cd54ec2",
"assets/assets/images/projects/aerium-v1/portfolio_design_2.png": "415b12138860ce60055b3ce39e517fde",
"assets/assets/images/projects/aerium-v1/portfolio_design_3.png": "4b8a024161c0d3f30b858ac60b9286d0",
"assets/assets/images/projects/roam/wireframes_signup_login.jpeg": "3f9c2d5af711cbc401036749fca0ec76",
"assets/assets/images/projects/roam/roam_profile.jpeg": "3351fb0171a75f53d2974e20e586db86",
"assets/assets/images/projects/roam/roam_onboarding.jpeg": "d6f2a2c09df8af0fc8708db8bd3c9a93",
"assets/assets/images/projects/roam/roam_home.jpeg": "9bcacb5453047dca89cf69352742765f",
"assets/assets/images/projects/roam/wireframes_app.jpeg": "2fba25598d725ec44a6b828448535e3a",
"assets/assets/images/projects/roam/wireframes_onboarding.jpeg": "0793bcaad704dc77c2115eca32ec488b",
"assets/assets/images/projects/roam/roam_cover.jpeg": "ece6bcb8551fd21c374c88e26a773b1a",
"assets/assets/images/projects/roam/roam_explore.jpeg": "545a73fcfd824fdc7aa66ec3b5601cf8",
"assets/assets/images/projects/roam/roam_overall.jpeg": "5c76cf22ede0a7955733f39d4439a055",
"assets/assets/images/projects/roam/roam_flow_chart.png": "50aa1d22e98a682fb24ad8beca7f306f",
"assets/assets/images/projects/login_catalog/login7.jpeg": "34412e31d874c3147f29d3bc522efbd2",
"assets/assets/images/projects/login_catalog/login_catalog_cover.jpg": "a9cfea79202ab9018d1332dcc5f221b6",
"assets/assets/images/projects/login_catalog/login8.png": "2bf8b3ab8d940dfb5c48069195c2d039",
"assets/assets/images/projects/login_catalog/login9.png": "4eb5737139e26eb31c1bea5e6e2c0a6b",
"assets/assets/images/projects/login_catalog/login4.png": "f5eb46c00b1ad99b48dc75648ae232c0",
"assets/assets/images/projects/login_catalog/login5.png": "bafb620a4388df5ef86cff21ef895491",
"assets/assets/images/projects/drop/drop_simple.png": "c4c00ba6b1933a304067dda102a922dd",
"assets/assets/images/projects/drop/drop_flowchart.png": "6601108c834215bb982c5fa49f586591",
"assets/assets/images/projects/drop/drop_minimal_design.png": "06c3434542050151428b3f66a0193244",
"assets/assets/images/projects/drop/drop_easy_access.gif": "7657c8f99a7a3a405cb71cb1f4bee892",
"assets/assets/images/projects/drop/drop_wireframes.gif": "155af5f6c5def746328626cfce09c163",
"assets/assets/images/projects/drop/drop_description.gif": "7a0eede4ed79d2468eeaec6d30347b3c",
"assets/assets/images/projects/drop/drop_thanks.gif": "7f63f39ed7c894ee6e0755f77a39afb5",
"assets/assets/images/projects/drop/drop_cover.png": "33bd23c50f72861a63d1222846b75bbe",
"assets/assets/images/projects/nimbus/nimbus.jpg": "9f925a888c2ff02c9f1206f99c2b155d",
"assets/assets/images/projects/nimbus/nimbus_cover.jpg": "d1f656617bb8217496dd38918002004c",
"assets/assets/images/projects/outfitr/outfitr_2.jpeg": "b5c6638904552202a14d3d65f6d69116",
"assets/assets/images/projects/outfitr/outfitr_5.jpeg": "32317c7e7d7bf50c3ca110d6d393e670",
"assets/assets/images/projects/outfitr/outfitr_4.jpeg": "4f45a2d1f2735a813f9e3ce4ca83f351",
"assets/assets/images/projects/outfitr/outfitr_6.jpeg": "8a986255dfcd301d00891cf0a6288df8",
"assets/assets/images/projects/outfitr/outfitr_cover.jpg": "73c49501f831207eb63ca115c5b1dd31",
"assets/assets/images/projects/outfitr/outfitr_1.jpeg": "5a72c14039670e01bcbfaccbff889551",
"assets/assets/images/projects/otp_package/otp_cover.png": "681203f52d45e67b2029e5cea7c3a60c",
"assets/assets/images/projects/flutter_catalog/screens.png": "f384d904e19edcdf3b83ac9fab4a2514",
"assets/assets/images/projects/flutter_catalog/typography.png": "b12b17f85e8e12bd2ccab08e987c640c",
"assets/assets/images/projects/flutter_catalog/flutter_catalog_cover.png": "7c2df9778791008fe807a7da4ade8873",
"assets/assets/images/projects/flutter_catalog/stats.png": "c6c5da388e4771644e3a0057737cc018",
"assets/assets/images/projects/flutter_catalog/onboarding.png": "78cd62661bd65bca48016781ec5af76d",
"assets/assets/images/projects/flutter_catalog/activities.png": "56b8a82f91b3bb17fc2da735be8309e2",
"assets/assets/images/projects/flutter_catalog/thanks.png": "f23385476a0df7db049d7b8f94714706",
"assets/assets/images/projects/aerium-v2/typography.jpg": "e16664ace87aa12b2266e6f8127ca05f",
"assets/assets/images/projects/aerium-v2/aerium_v2.jpg": "33ec4d62fe74fb6ee3b01301f92ceb9c",
"assets/assets/images/projects/aerium-v2/overall.jpg": "f114c609432d9115658f5477900f66a7",
"assets/assets/images/projects/aerium-v2/last.jpg": "0f5481e6a2d7a92bb3ceed2787bee1ee",
"assets/assets/images/projects/aerium-v2/first.jpg": "d7a4be69fcea5718ce8fdaa844ce0988",
"assets/assets/images/projects/foodybite/foodybite_home_flow.png": "f144497bae302b17e440392f547410e7",
"assets/assets/images/projects/foodybite/foodybite_cover.png": "74247c457d845a4af0762acfd919410a",
"assets/assets/images/projects/foodybite/foodybite_starting_flow.png": "77c7833485f0a71c95e3a74f3f01b7c4",
"assets/assets/images/projects/foodybite/foodybite_typography.png": "af6e1b156ad00cfb382824b30ba38a35",
"assets/assets/images/projects/foodybite/foodybite_home.png": "831c86f2e1dd6fa238acd532e41b3607",
"assets/assets/images/projects/foodybite/foodybite_review_favorite_notifications_flow.png": "e80ce1073e823a2fc83ddbf1515794f7",
"assets/assets/images/projects/disneyplus/disneyplus_header.png": "1ef584f42c10fd2f994f44e35d281751",
"assets/assets/images/projects/disneyplus/disneyplus_great_menu.png": "d13b01ee672be2e3e884fe866db90359",
"assets/assets/images/projects/disneyplus/disneyplus_downloads_feature.png": "3bb3d18e2b7af7b62e3bc90a8deed037",
"assets/assets/images/projects/disneyplus/disneyplus_more_description.png": "54c40930e0035fee095cc5f26e09e8d4",
"assets/assets/images/projects/disneyplus/disneyplus_components.png": "74d9e2263cebd38337ac2ae9d2f23b16",
"assets/assets/images/projects/disneyplus/disneyplus_cover.png": "8de5750c33fe401a0404a125ce5466a1",
"assets/assets/images/projects/disneyplus/disneyplus_mockups.png": "ec3d2333044bc2622030e38eb84a1b90",
"assets/assets/images/projects/disneyplus/disneyplus_the_end.png": "32e658209ce45e9227860a8c0fbf1b54",
"assets/assets/images/projects/disneyplus/mockups.png": "bfec31223be46e6c269d8bc71f3f707e",
"assets/assets/images/projects/disneyplus/disneyplus_profiles.png": "ee5c8f987396dbb6157911982b9e983d",
"assets/assets/images/projects/disneyplus/disneyplus_description.png": "f049e03a0d786b44d57f80e702f10a5c",
"assets/assets/images/projects/disneyplus/disneyplus_theme.png": "b4a28335035d4b169f1033313801fcc5",
"assets/assets/images/projects/disneyplus/disneyplus_designs.png": "084289a49e4ec07af37d41eb0b919123",
"assets/assets/images/projects/disneyplus/disneyplus_home.png": "7c3f46edc91974a22db6ecab11e49cbd",
"assets/assets/images/cmu_cert.png": "522cfd8c2bf621d86dbbca32c7624377",
"assets/assets/images/cop-28.png": "468cc4fd2230c0220bb9257c6f3021b2",
"assets/assets/images/circle.png": "663d5187ada8666bfa87120d1665605f",
"assets/assets/images/right-arrow.png": "62a7bab73a0fe40acd3f4555adfcab91",
"assets/assets/images/android_basics_cert.png": "3279aee63a95e1b4df4e4999364f8749",
"assets/assets/images/works.png": "5c6f8eb3a22f703781aad6c2528cf0cd",
"assets/assets/images/david_legend.png": "bac667358275697e63db4c888a736df9",
"assets/assets/images/forbes.svg": "0b7c2e7d9c906c2942c410d826b9ded6",
"assets/assets/images/certs/WhatsApp%2520Image%25202025-12-09%2520at%252018.21.51.jpeg": "ab8d55083573dde4daaea4dd4196944d",
"assets/assets/images/certs/WhatsApp%2520Image%25202025-12-09%2520at%252018.21.52%2520(1).jpeg": "b162f4b89973cc37d11d61bc7de8d332",
"assets/assets/images/certs/WhatsApp%2520Image%25202025-12-09%2520at%252018.21.52.jpeg": "6a4ac556dcf6c6344c6d3ca6d7bd271a",
"assets/assets/images/certs/Screenshot%25202025-12-29%2520at%252020.27.14.png": "9031942f19aa8318d3a894b0ce841eec",
"assets/assets/images/certs/Screenshot%25202025-12-29%2520at%252020.26.52.png": "c392939ba4dce5d66f274f1389e9b77c",
"assets/assets/images/dev_meditate.png": "742e79b9b388e0a9304a12eb0f8f6291",
"assets/assets/images/kiran_rai.jpeg": "65c66ae445af42af151d07f390462ce8",
"assets/assets/images/ticker-logos/yahoo-news-logo.png": "71b0646c50013c00cbb085cbd6c41c2e",
"assets/assets/images/ticker-logos/sports-illustrated.svg": "6546ae8b1884839461cd3e7b6e741296",
"assets/assets/images/ticker-logos/gq.svg": "0c5e41740d79ca8cab804ded2bb28fe1",
"assets/assets/images/ticker-logos/athlon.png": "b054eb5d888fe108f15bd8a995c6f361",
"assets/assets/images/ticker-logos/thesun.svg": "9ac1f062697898ff6d0bf8c1db2bb55f",
"assets/assets/images/ticker-logos/mailonline.png": "3af6737c525b6f6618659b2b195ddb0b",
"assets/assets/images/ticker-logos/README.md": "798a97f5bbabca93bf9dd3ef46414573",
"assets/assets/images/ticker-logos/khaleej-times.svg": "d8629d42d5358f4d329d406086f009c4",
"assets/assets/images/ticker-logos/associated-press.svg": "0954e9799be7ec87ef73f53597e7b11d",
"assets/assets/images/ticker-logos/forbes.svg": "2ff39411184ca9d9affabd2794a5dfaf",
"assets/assets/images/ticker-logos/athlon-sports.svg": "007699a8dd817cd6ec55b1f58ec029b0",
"assets/assets/images/ticker-logos/daily-express.svg": "99f9bc109b97e578cd6951afe4ffc93f",
"assets/assets/images/ticker-logos/time-magazine.svg": "8ff71fe4930d023be0f8f08f91e2282a",
"assets/assets/images/ticker-logos/daily-mirror.png": "3b09e3888eb74f7ea945b2ed211e801f",
"assets/assets/images/down-arrow-2.png": "de203dedb01f2871b4ebbec490c20a6c",
"assets/assets/images/photos/47.jpeg": "14ab00614c80544a54d48385ffd472c9",
"assets/assets/images/photos/10.jpeg": "cbdfba198ab966e4a8e797fb9a68ec93",
"assets/assets/images/photos/51.jpeg": "648e1409aaa4488726f11e14fdd4d7c8",
"assets/assets/images/photos/84.jpeg": "e754349f6846d95e1bff581066f840e1",
"assets/assets/images/photos/26.jpeg": "bbdcc7736997b354f136b687ad1646e8",
"assets/assets/images/photos/71.jpeg": "5204571c2a50f6e00294f0fff5adadb2",
"assets/assets/images/photos/67.jpeg": "967932878fef2c48764e88ca5e84fd42",
"assets/assets/images/photos/30.jpeg": "2a7602158a5ab99d3ae2d4afa5d9190c",
"assets/assets/images/photos/31.jpeg": "3ade7c12d07d57664687376d9e29a1a7",
"assets/assets/images/photos/66.jpeg": "67079511ccab78f0ec0f97f27ae670bb",
"assets/assets/images/photos/70.jpeg": "9e75bd320af70dd39ca0396dd1574b59",
"assets/assets/images/photos/27.jpeg": "321cd1c80bbda91574cea02e39129f96",
"assets/assets/images/photos/85.jpeg": "41388eab0a46d7fd3269ef86d796e7a1",
"assets/assets/images/photos/1.jpeg": "f0ca963f88f6e418847613bde00a8d42",
"assets/assets/images/photos/50.jpeg": "9484119ab0c51238700a8e30690dd633",
"assets/assets/images/photos/11.jpeg": "c3bcc7ef9601e819a0440285e2cd6a7c",
"assets/assets/images/photos/46.jpeg": "e14a51f3477a23a1aa23c1db62c7fe4c",
"assets/assets/images/photos/20.jpeg": "498ba3fb82effaefe2bb2177d9ecc090",
"assets/assets/images/photos/77.jpeg": "65c66ae445af42af151d07f390462ce8",
"assets/assets/images/photos/61.jpeg": "7514e67787e90d6267dc366e35be83a4",
"assets/assets/images/photos/36.jpeg": "ce8f67cf444f1cc47dd74a5b1f56dd5f",
"assets/assets/images/photos/41.jpeg": "d4f6d87d20399964bc4cb70d86d7295e",
"assets/assets/images/photos/16.jpeg": "6e2ac7470852eb2fd09073eb577cd096",
"assets/assets/images/photos/57.jpeg": "e9bff34933ebc683e4fb886777b0f382",
"assets/assets/images/photos/6.jpeg": "323e1efd979864913439f1cdd80f4d56",
"assets/assets/images/photos/82.jpeg": "9f3e0179df064b0d4ada657265faf1af",
"assets/assets/images/photos/83.jpeg": "5f6aea5b3bab2de7b6be6c994b9b65e6",
"assets/assets/images/photos/7.jpeg": "6e193b7a15664761b47ac6158010cbf4",
"assets/assets/images/photos/56.jpeg": "bbc1b7c230af8e3608143245465251a1",
"assets/assets/images/photos/17.jpeg": "6500810a308bc6fb1d49a218d7985e97",
"assets/assets/images/photos/40.jpeg": "ad48fb506dc6d6b53dfe00b87db79eea",
"assets/assets/images/photos/37.jpeg": "1de73c5a91790cd0967f2f208a8252ae",
"assets/assets/images/photos/60.jpeg": "562ca1ece742941c0ca7865552135579",
"assets/assets/images/photos/76.jpeg": "65c66ae445af42af151d07f390462ce8",
"assets/assets/images/photos/21.jpeg": "e19829b93ef1fe77ce20b51d6a6828a1",
"assets/assets/images/photos/34.jpeg": "54d3681f645a05bd78bb62c6d0cf4b32",
"assets/assets/images/photos/63.jpeg": "2052391df2f0a447cf4c649eda315800",
"assets/assets/images/photos/8.jpeg": "5a1444eb75a70fdd2bcfe13a3d18bd08",
"assets/assets/images/photos/75.jpeg": "5bce328b7b69494348985e0c0b386ea2",
"assets/assets/images/photos/22.jpeg": "f24adb6d340a1c64fae53fb0d39e6b95",
"assets/assets/images/photos/59.jpeg": "4ed1165fee83d79237a0ec84af4094d1",
"assets/assets/images/photos/18.jpeg": "5f2d385bce623d042c93424a449403f2",
"assets/assets/images/photos/38.jpeg": "52621e50542c0b1f869a65b08754569b",
"assets/assets/images/photos/80.jpeg": "9c663dd0a22bef142d7d56d80ef6eb0a",
"assets/assets/images/photos/4.jpeg": "5646d473fec5551e326c89450fa95b32",
"assets/assets/images/photos/79.jpeg": "f846acd6c23ffbb6fe74ea228b000a71",
"assets/assets/images/photos/55.jpeg": "bf14dbbfe3d0c374f87dbfe9e473033b",
"assets/assets/images/photos/14.jpeg": "4e64beee3ba388304ca7d4b4908f70e9",
"assets/assets/images/photos/43.jpeg": "2c70133d0b8b9c732fa2e0f2ca162782",
"assets/assets/images/photos/42.jpeg": "f73a1ef739408d459b2355720bbb715c",
"assets/assets/images/photos/15.jpeg": "955cdd6093b5e87df5959896e02906ec",
"assets/assets/images/photos/54.jpeg": "a00e16404f747c052e6e262cb61ac111",
"assets/assets/images/photos/78.jpeg": "f846acd6c23ffbb6fe74ea228b000a71",
"assets/assets/images/photos/5.jpeg": "9d9991422328b2aced31fdc15fe1cf95",
"assets/assets/images/photos/81.jpeg": "9c663dd0a22bef142d7d56d80ef6eb0a",
"assets/assets/images/photos/39.jpeg": "7a9a8d297eca42baaee3ab6f61c81c86",
"assets/assets/images/photos/19.jpeg": "243ff5c158c096122532e0258496f652",
"assets/assets/images/photos/58.jpeg": "dd1e89692a0ac7bd1f963282ddbbec6b",
"assets/assets/images/photos/23.jpeg": "500398487549564c7c245321c97b75b9",
"assets/assets/images/photos/74.jpeg": "5bce328b7b69494348985e0c0b386ea2",
"assets/assets/images/photos/62.jpeg": "b3a580460a5a6738f293a061b7796efc",
"assets/assets/images/photos/9.jpeg": "ed3941a39a389848f39171603b03583c",
"assets/assets/images/photos/35.jpeg": "d971e1c691bff0ddb449e36dffa2f28e",
"assets/assets/images/photos/69.jpeg": "689cfc038aaf9c96ded9c8277b84c9f3",
"assets/assets/images/photos/2.jpeg": "481195f709dce06a0a87bf0b913ad43e",
"assets/assets/images/photos/28.jpeg": "c95f17c6295e37f2fb81920be545c66a",
"assets/assets/images/photos/53.jpeg": "d52056e929824851fbadf58607c52b49",
"assets/assets/images/photos/12.jpeg": "77133de03c08f414e6a2c405c48c678b",
"assets/assets/images/photos/45.jpeg": "efd4151e4f87b8bf9c9e3bda5ff34617",
"assets/assets/images/photos/32.jpeg": "3b36956bba6a232fe207320f71e31a7e",
"assets/assets/images/photos/65.jpeg": "4dcb1fc20431d8e801c469c5668dda20",
"assets/assets/images/photos/73.jpeg": "16b57d54aa32b16fb7ecc172d16da074",
"assets/assets/images/photos/24.jpeg": "db14486aff17f3f2c6901da6e2081b57",
"assets/assets/images/photos/49.jpeg": "7ebd19819018e10a52c2b7c8467035c6",
"assets/assets/images/photos/48.jpeg": "b4626be667d52ac3dc2e8910cff9a62b",
"assets/assets/images/photos/25.jpeg": "b3f571b9935fa8d3f451da6dff9cdc0d",
"assets/assets/images/photos/72.jpeg": "ff113a5c6a6094eb674df77d3db27329",
"assets/assets/images/photos/64.jpeg": "108b1051cc501dcf3c84fd1b5c55d6df",
"assets/assets/images/photos/33.jpeg": "1e2be0b9b1fa07ec44f8a4835ce1229d",
"assets/assets/images/photos/44.jpeg": "2e5e8409ac587b28f63793d8311866fe",
"assets/assets/images/photos/13.jpeg": "400b1641dbe262a294e76c73463d4600",
"assets/assets/images/photos/52.jpeg": "f02244b9d1c2aafde31b44f58f3bf3d9",
"assets/assets/images/photos/29.jpeg": "4ccd04b0d7f3810ffdb3395321f9a1b6",
"assets/assets/images/photos/68.jpeg": "e3b3afe5db7dbafa2fb24c263ecbc69b",
"assets/assets/images/photos/3.jpeg": "a3f78d601eeba63dea064a902370e594",
"assets/assets/images/google_play.png": "7c42f3803d546db3d393106501dba541",
"assets/assets/images/skills.png": "2bd1870ebedbbd39a41827675a2846c3",
"assets/assets/images/up-arrow.png": "d0c6457f5704962b99f0e6aa3e9b18e7",
"assets/assets/images/skills1.png": "77752281625f377820cdc5de7e66512c",
"assets/assets/images/skills2.png": "5849f99db0aaf1026199cd184087deae",
"assets/assets/fonts/visuelt/VisueltPro-Black.ttf": "691b6f9aa3ee625e3cd8da2f8849a126",
"assets/assets/fonts/visuelt/VisueltPro-ExtraLight.ttf": "90bfa0766e43260710e3c6ac0f78c9e9",
"assets/assets/fonts/visuelt/VisueltPro-Regular.ttf": "0f8cd2494eb8c5e3a33352b2dd38fd61",
"assets/assets/fonts/visuelt/VisueltPro-Bold.ttf": "18acd33c965a455418d4204f0f334ea8",
"assets/assets/fonts/visuelt/VisueltPro-Thin.ttf": "82d7b5b67c24f00acb08f2dccf1fd03b",
"assets/assets/fonts/visuelt/VisueltPro-Medium.ttf": "cf4dbc20776a2b309fe30a9bbfe7de0a",
"assets/assets/fonts/visuelt/VisueltPro-Light.ttf": "2a1df2ff00c2611bf1b7fdeeaeebfa59",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
