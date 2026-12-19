import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    acl_alarm_create: {
                        table: 'sys_security_acl'
                        id: '6cef723fef204e91b881148698e836e6'
                    }
                    acl_alarm_delete: {
                        table: 'sys_security_acl'
                        id: '45103171448848198a4b9fa3caf41357'
                    }
                    acl_alarm_read: {
                        table: 'sys_security_acl'
                        id: '2c7c70124ea14b29908e8bd310b7f4e1'
                    }
                    acl_alarm_write: {
                        table: 'sys_security_acl'
                        id: 'b8955e31670f4cb09073e79e513a6495'
                    }
                    acl_combo_create: {
                        table: 'sys_security_acl'
                        id: '554c2ccaff534375b4881f0f765ca132'
                    }
                    acl_combo_delete: {
                        table: 'sys_security_acl'
                        id: '32de4d6e738c489ebf0a1035036ceb87'
                    }
                    acl_combo_read: {
                        table: 'sys_security_acl'
                        id: '926979942dd24c1cad4868ddb7b408cd'
                    }
                    acl_combo_write: {
                        table: 'sys_security_acl'
                        id: '07468d10416149ebb6fe9920b7a4aa8c'
                    }
                    acl_device_create: {
                        table: 'sys_security_acl'
                        id: 'cef7ebb8a7b44786bebe6de01465f510'
                    }
                    acl_device_delete: {
                        table: 'sys_security_acl'
                        id: '05a0b7eec2004ad18cbfd63b7fc18c2e'
                    }
                    acl_device_read: {
                        table: 'sys_security_acl'
                        id: 'a8bfbd37822c464aa1088034c2fa2bca'
                    }
                    acl_device_write: {
                        table: 'sys_security_acl'
                        id: '5cf3f5a0feac41ba80661774bb0eaefc'
                    }
                    acl_incident_create: {
                        table: 'sys_security_acl'
                        id: 'e6ffa12b445e4c068133e082e7a9be21'
                    }
                    acl_incident_delete: {
                        table: 'sys_security_acl'
                        id: 'acf2a7985eb1421cad311fddf07c6983'
                    }
                    acl_incident_read: {
                        table: 'sys_security_acl'
                        id: '25826c1543c64fc2af0bcaac97d56281'
                    }
                    acl_incident_write: {
                        table: 'sys_security_acl'
                        id: 'eb50231e5c4445bb9d17b295c32bb787'
                    }
                    acl_ingest_delete: {
                        table: 'sys_security_acl'
                        id: '2e23caf7a59b4397b726bd370332e8c0'
                    }
                    acl_ingest_read: {
                        table: 'sys_security_acl'
                        id: '9795126dfb03424d9da8c03212812a91'
                    }
                    acl_maint_create: {
                        table: 'sys_security_acl'
                        id: '1ce1a8d18f5743c48fab30b328af80f8'
                    }
                    acl_maint_delete: {
                        table: 'sys_security_acl'
                        id: '733ff86872354fa1957d2df86ae04a8e'
                    }
                    acl_maint_read: {
                        table: 'sys_security_acl'
                        id: '3f9fbf25f7e646eebe02b4f1cccb63b9'
                    }
                    acl_maint_write: {
                        table: 'sys_security_acl'
                        id: '9bcd1e66fe804e7f9f5fac097ddf0ae5'
                    }
                    acl_mwindow_create: {
                        table: 'sys_security_acl'
                        id: 'd5005c62d19a4332bd422b38832cb172'
                    }
                    acl_mwindow_delete: {
                        table: 'sys_security_acl'
                        id: '7bbd62a051be4bffa2e8964cb5def750'
                    }
                    acl_mwindow_read: {
                        table: 'sys_security_acl'
                        id: '0a18b4cda0744e2aa8387c57f1408fbc'
                    }
                    acl_mwindow_write: {
                        table: 'sys_security_acl'
                        id: '3ea71d840f914f559fdc3ad6bbdd6553'
                    }
                    acl_playbook_create: {
                        table: 'sys_security_acl'
                        id: '085ad0be79204058a943149d50fb4755'
                    }
                    acl_playbook_delete: {
                        table: 'sys_security_acl'
                        id: '2f3c76b68f2c4e00b5dd7f015feb5d6a'
                    }
                    acl_playbook_read: {
                        table: 'sys_security_acl'
                        id: '232ec43c91ed4f0baa3befd8b2b950d6'
                    }
                    acl_playbook_write: {
                        table: 'sys_security_acl'
                        id: '6e6bb80e287547ad85e012c23d00521b'
                    }
                    acl_rstep_create: {
                        table: 'sys_security_acl'
                        id: 'a41de530969a45ecbd0abac2da65a81e'
                    }
                    acl_rstep_delete: {
                        table: 'sys_security_acl'
                        id: '151d6d8a03f3422f917878c2e859fb10'
                    }
                    acl_rstep_read: {
                        table: 'sys_security_acl'
                        id: 'b834c044a35d446c8c470518f626ffbd'
                    }
                    acl_rstep_write: {
                        table: 'sys_security_acl'
                        id: '8ce8e397fd784ac1ab6cc4271026b7aa'
                    }
                    acl_rule_create: {
                        table: 'sys_security_acl'
                        id: 'b4560cdc5a35412f8cc410c4ca9e5fa0'
                    }
                    acl_rule_delete: {
                        table: 'sys_security_acl'
                        id: 'f52fffee8b104e76b10917e32ec2d77f'
                    }
                    acl_rule_read: {
                        table: 'sys_security_acl'
                        id: '5f2d1358024c4ab585eeea8508d3f580'
                    }
                    acl_rule_write: {
                        table: 'sys_security_acl'
                        id: '72b39a91d8f34f9c8061868cbf2cdcee'
                    }
                    acl_site_create: {
                        table: 'sys_security_acl'
                        id: 'a0621d321e884cb18bce21febf49908c'
                    }
                    acl_site_delete: {
                        table: 'sys_security_acl'
                        id: '1d6b532e2e44488f8ac50c746d9f199f'
                    }
                    acl_site_read: {
                        table: 'sys_security_acl'
                        id: 'b8e9fba6d0b74021bd3f003155ae10eb'
                    }
                    acl_site_write: {
                        table: 'sys_security_acl'
                        id: '4d18a51ecf4b42ea969ba8b90ac93d0f'
                    }
                    'app.css': {
                        table: 'sys_ux_theme_asset'
                        id: '32aa577d74194c28a94688601612b310'
                    }
                    atf_acl: {
                        table: 'sys_atf_test'
                        id: 'b90940e91bb14c51a6e74a95b08b2826'
                    }
                    atf_acl_alarm: {
                        table: 'sys_atf_step'
                        id: 'ca582317033e4433a18133396b7eb758'
                    }
                    atf_acl_rule: {
                        table: 'sys_atf_step'
                        id: '6c22e9077f104c2abe36297799766992'
                    }
                    atf_acl_site: {
                        table: 'sys_atf_step'
                        id: '372424f6040f4d66a6ae62d7f7376699'
                    }
                    atf_acl_user: {
                        table: 'sys_atf_step'
                        id: '8bf08e5a3faa4bd5a5e282dfd54338b6'
                    }
                    atf_advanced: {
                        table: 'sys_atf_test'
                        id: 'b68439d344e8470a99e74a7ac7ce75c9'
                    }
                    atf_advanced_script: {
                        table: 'sys_atf_step'
                        id: 'cd7e72fa262f4ecf83c597f7ff29979b'
                    }
                    atf_advanced_user: {
                        table: 'sys_atf_step'
                        id: '7e55431851a54f35b0928a78d952f544'
                    }
                    atf_api: {
                        table: 'sys_atf_test'
                        id: '7c3a442443df43f481a67474481d62a0'
                    }
                    atf_api_auth: {
                        table: 'sys_atf_test'
                        id: '6c6ef73d01674bca9109af2bb8149833'
                    }
                    atf_api_script: {
                        table: 'sys_atf_step'
                        id: 'af87573592a5432faa760ac2278885a2'
                    }
                    atf_api_user: {
                        table: 'sys_atf_step'
                        id: 'da30e25cc1004ebd8fa45e2bf6e41b15'
                    }
                    atf_auth_script: {
                        table: 'sys_atf_step'
                        id: 'ea5acd3e8535401aa6b9f6da60a8a0a8'
                    }
                    atf_auth_user: {
                        table: 'sys_atf_step'
                        id: '10a4916a11ca4c02858a2539c7933563'
                    }
                    atf_correlation: {
                        table: 'sys_atf_test'
                        id: '084104d87fa34b60a1cb8db2ac990d6c'
                    }
                    atf_correlation_script: {
                        table: 'sys_atf_step'
                        id: '5634e0f29bd348909b55ca91c338e1fc'
                    }
                    atf_correlation_user: {
                        table: 'sys_atf_step'
                        id: '535a8bc59cb74e299e9b39aeda9b9bb9'
                    }
                    atf_health: {
                        table: 'sys_atf_test'
                        id: 'e5fb8bdef61a46c89c92b7355e386480'
                    }
                    atf_health_script: {
                        table: 'sys_atf_step'
                        id: 'ebcf046193074a34a12e9025ba083de9'
                    }
                    atf_health_user: {
                        table: 'sys_atf_step'
                        id: '7e66c632395444bbbd310a077a4d84b4'
                    }
                    atf_integrations: {
                        table: 'sys_atf_test'
                        id: '5153b316fbf445adb0463843bbce7802'
                    }
                    atf_integrations_script: {
                        table: 'sys_atf_step'
                        id: '1544ed760e364a7b8ebc2c5c9443258e'
                    }
                    atf_integrations_user: {
                        table: 'sys_atf_step'
                        id: 'd887c69057b940a9aae578af1e4deb40'
                    }
                    atf_playbooks: {
                        table: 'sys_atf_test'
                        id: 'fd6bba29f57f44978443d1510bd1ccb3'
                    }
                    atf_playbooks_script: {
                        table: 'sys_atf_step'
                        id: 'e7c53cf5312742afa978a4e28e5c82e2'
                    }
                    atf_playbooks_user: {
                        table: 'sys_atf_step'
                        id: '9f92ea3fa65f4940a723511583d00b6e'
                    }
                    atf_suite: {
                        table: 'sys_atf_test_suite'
                        id: 'ba9f77b3c4414bb68228e39adcb6243e'
                    }
                    atf_webhook: {
                        table: 'sys_atf_test'
                        id: '4e90ed348ce64f91a28e78858944d14f'
                    }
                    atf_webhook_script: {
                        table: 'sys_atf_step'
                        id: '0c70c4c2d7784e97a2e3da49c685ccf0'
                    }
                    atf_webhook_user: {
                        table: 'sys_atf_step'
                        id: '865e72005200470b9f5ded5d1c291892'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'c73d2aa407524954bf9c7c31463d094a'
                    }
                    br_attach_playbook: {
                        table: 'sys_script'
                        id: '1b3e112122634d6dbaf7e23ea4ff1260'
                    }
                    br_close_incident_alarms: {
                        table: 'sys_script'
                        id: '97d6260c65744f768fe89773e38f99d1'
                    }
                    br_device_cmdb: {
                        table: 'sys_script'
                        id: '92ec3de6828b46c082c9588c08dd7bc6'
                    }
                    br_rollup_step: {
                        table: 'sys_script'
                        id: '30e9eed19b88441a95ac25420000e27f'
                    }
                    br_stamp_step: {
                        table: 'sys_script'
                        id: 'ebd47815bc284b7e96e13ef9bddcd271'
                    }
                    demo_combo_door_forced_motion: {
                        table: 'x_2362746_sentinel_combo'
                        id: '2e344aba47f0424d8cbda3593c19411b'
                    }
                    demo_combo_invalid_badge_door_forced: {
                        table: 'x_2362746_sentinel_combo'
                        id: '1723572822b348cc9ad1adfa36b846c6'
                    }
                    demo_combo_tamper_motion: {
                        table: 'x_2362746_sentinel_combo'
                        id: 'e80c2e80623c4e4ab313b37a3350306c'
                    }
                    demo_device_acs_atl_0001: {
                        table: 'x_2362746_sentinel_device'
                        id: '5e7a27ca2dee4457a9891fc64f32bcea'
                    }
                    demo_device_acs_atl_0002: {
                        table: 'x_2362746_sentinel_device'
                        id: 'eb1322b648bd4d62b94b9add894e345f'
                    }
                    demo_device_acs_atl_0003: {
                        table: 'x_2362746_sentinel_device'
                        id: '2a3e87f2a61744399ebc66d24dff74bf'
                    }
                    demo_device_acs_atl_0004: {
                        table: 'x_2362746_sentinel_device'
                        id: 'b4d6f0a864244300a87521b1cb19e898'
                    }
                    demo_device_acs_aus_0001: {
                        table: 'x_2362746_sentinel_device'
                        id: 'bf1d5003c9b142bd9c80fb1238e63692'
                    }
                    demo_device_acs_aus_0002: {
                        table: 'x_2362746_sentinel_device'
                        id: '6344679673664fc8af61da92b0e1fe6a'
                    }
                    demo_device_acs_aus_0003: {
                        table: 'x_2362746_sentinel_device'
                        id: '41c7c5262c654fd5a46a03a5f6f50d67'
                    }
                    demo_device_acs_aus_0004: {
                        table: 'x_2362746_sentinel_device'
                        id: '7660cfe3953d49a4bdda751a026e4350'
                    }
                    demo_device_acs_clt_0001: {
                        table: 'x_2362746_sentinel_device'
                        id: '3a2a19174db94b3b9bd0c8264a4424f8'
                    }
                    demo_device_acs_clt_0002: {
                        table: 'x_2362746_sentinel_device'
                        id: 'e73db30ae8d24a29b77bdb6dbbb231aa'
                    }
                    demo_device_acs_dal_0001: {
                        table: 'x_2362746_sentinel_device'
                        id: '5ad646cba5344274aa5465a6d89d948c'
                    }
                    demo_device_acs_dal_0002: {
                        table: 'x_2362746_sentinel_device'
                        id: 'dc99365968b846df8561616bb8b96d12'
                    }
                    demo_device_acs_dal_0003: {
                        table: 'x_2362746_sentinel_device'
                        id: '2a0a4dfda9504157810062cbca71df4f'
                    }
                    demo_device_acs_dc_0001: {
                        table: 'x_2362746_sentinel_device'
                        id: 'e82d3022b10e47a091fbe810d3350094'
                    }
                    demo_device_acs_dc_0002: {
                        table: 'x_2362746_sentinel_device'
                        id: '292ce88f415640d18ba3cc9a212248b3'
                    }
                    demo_device_acs_evv_0001: {
                        table: 'x_2362746_sentinel_device'
                        id: '73e15e3e4a57444bb0665ad5e3b6890f'
                    }
                    demo_device_acs_evv_0002: {
                        table: 'x_2362746_sentinel_device'
                        id: 'a63c33f0da744e03aa42770d8adb1bce'
                    }
                    demo_device_acs_ewr_0001: {
                        table: 'x_2362746_sentinel_device'
                        id: 'cbb48d60a659428b8b327461b1b1518b'
                    }
                    demo_device_acs_ewr_0002: {
                        table: 'x_2362746_sentinel_device'
                        id: 'fbc1f6feb0324817b43fca2f10a66833'
                    }
                    demo_device_acs_ewr_0003: {
                        table: 'x_2362746_sentinel_device'
                        id: '93387cd33d024c82a7586a07809d3eb5'
                    }
                    demo_device_acs_fwa_0001: {
                        table: 'x_2362746_sentinel_device'
                        id: 'e0b64302918742f8984fe2354f6a5d19'
                    }
                    demo_device_acs_fwa_0002: {
                        table: 'x_2362746_sentinel_device'
                        id: '255b5d594f9846d28c311ffac0a431b5'
                    }
                    demo_device_acs_fwa_0003: {
                        table: 'x_2362746_sentinel_device'
                        id: '5703f1ae1e5347d2ab7b5aaf812ed739'
                    }
                    demo_device_acs_fwa_0004: {
                        table: 'x_2362746_sentinel_device'
                        id: '5c058a6b2f8741e383222ca741ababc7'
                    }
                    demo_device_acs_hq_0001: {
                        table: 'x_2362746_sentinel_device'
                        id: '096f3e61fb7a41e9b6eca6a755ae7940'
                    }
                    demo_device_acs_hq_0002: {
                        table: 'x_2362746_sentinel_device'
                        id: '5ee2674778034a609695391f52818622'
                    }
                    demo_device_acs_hq_0003: {
                        table: 'x_2362746_sentinel_device'
                        id: 'a79467ae82d44462a316d6ca035abee4'
                    }
                    demo_device_acs_hq_0004: {
                        table: 'x_2362746_sentinel_device'
                        id: 'b4c223b5baea4b8eb702057cf7c71dbf'
                    }
                    demo_device_acs_ind_0001: {
                        table: 'x_2362746_sentinel_device'
                        id: 'dec571ef5e4949578b8a57baedac1745'
                    }
                    demo_device_acs_ind_0002: {
                        table: 'x_2362746_sentinel_device'
                        id: '53160b7738bc4962aa01e2b4af78e7ae'
                    }
                    demo_device_acs_ind_0003: {
                        table: 'x_2362746_sentinel_device'
                        id: '250cc40af6424b07b08c192d10dc4644'
                    }
                    demo_device_acs_lax_0001: {
                        table: 'x_2362746_sentinel_device'
                        id: '4989d704beb44f2a8d2fc4406f0e0688'
                    }
                    demo_device_acs_lax_0002: {
                        table: 'x_2362746_sentinel_device'
                        id: '624232d88bd9420996d9631b709fd296'
                    }
                    demo_device_acs_lax_0003: {
                        table: 'x_2362746_sentinel_device'
                        id: '895e3be9545e4ae394827ecaedfde122'
                    }
                    demo_device_acs_lax_0004: {
                        table: 'x_2362746_sentinel_device'
                        id: 'f890d4203f554a16b603af74f862ae01'
                    }
                    demo_device_acs_sfo_0001: {
                        table: 'x_2362746_sentinel_device'
                        id: 'b062435cf9964c29948afca76d95187d'
                    }
                    demo_device_acs_sfo_0002: {
                        table: 'x_2362746_sentinel_device'
                        id: '6abad87a3ca642b195bdd5bb37d2d608'
                    }
                    demo_device_acs_sfo_0003: {
                        table: 'x_2362746_sentinel_device'
                        id: '3875f74b2c034710954855612cb96d39'
                    }
                    demo_device_ids_aus_0201: {
                        table: 'x_2362746_sentinel_device'
                        id: 'd5e42471c9b845ecba340644cd0abaf3'
                    }
                    demo_device_ids_dal_0201: {
                        table: 'x_2362746_sentinel_device'
                        id: '174cde9738d544c981e97b9b043c6c69'
                    }
                    demo_device_ids_dc_0201: {
                        table: 'x_2362746_sentinel_device'
                        id: 'e51ad786e7dd44799b3d386608adee26'
                    }
                    demo_device_ids_evv_0201: {
                        table: 'x_2362746_sentinel_device'
                        id: 'b746cd8d3ffb45acaeab1fa12e882e13'
                    }
                    demo_device_ids_ewr_0201: {
                        table: 'x_2362746_sentinel_device'
                        id: 'b3a11c3c07e342bb8ff48937f2221d54'
                    }
                    demo_device_ids_ind_0201: {
                        table: 'x_2362746_sentinel_device'
                        id: 'f5a1c40cad704352ac67cc64bb97638a'
                    }
                    demo_device_ids_sfo_0201: {
                        table: 'x_2362746_sentinel_device'
                        id: '856ca187cb81499d92c5f5d93f4c4cba'
                    }
                    demo_device_vms_atl_0101: {
                        table: 'x_2362746_sentinel_device'
                        id: '98cbdc10586c4bbc92543b96b4b80650'
                    }
                    demo_device_vms_atl_0102: {
                        table: 'x_2362746_sentinel_device'
                        id: '6c375b78f2064991981366b615eee0c0'
                    }
                    demo_device_vms_aus_0101: {
                        table: 'x_2362746_sentinel_device'
                        id: '9ff7a1fa2b424cfbb4906d71ee841500'
                    }
                    demo_device_vms_clt_0101: {
                        table: 'x_2362746_sentinel_device'
                        id: '75949ad90f5c40b7a637b839cc0d82fe'
                    }
                    demo_device_vms_dal_0101: {
                        table: 'x_2362746_sentinel_device'
                        id: '13067a5d9e244fa3b8f290cae72a7b4a'
                    }
                    demo_device_vms_dc_0101: {
                        table: 'x_2362746_sentinel_device'
                        id: 'c8b86277f4054153a524cc39ec8b8cf7'
                    }
                    demo_device_vms_evv_0101: {
                        table: 'x_2362746_sentinel_device'
                        id: '9ad37f529e9c4bd3a451f10f1ab40b3d'
                    }
                    demo_device_vms_ewr_0101: {
                        table: 'x_2362746_sentinel_device'
                        id: '5cb4e71eac4e436ea5a5649c2c509346'
                    }
                    demo_device_vms_ewr_0102: {
                        table: 'x_2362746_sentinel_device'
                        id: '7c1b8c91934f43f5a7fbb9730a1298bc'
                    }
                    demo_device_vms_fwa_0101: {
                        table: 'x_2362746_sentinel_device'
                        id: 'ba85cddd88e34399800cd6ff8f901a0f'
                    }
                    demo_device_vms_hq_0101: {
                        table: 'x_2362746_sentinel_device'
                        id: '4149eff604e84824ac274c8e383eebb4'
                    }
                    demo_device_vms_ind_0101: {
                        table: 'x_2362746_sentinel_device'
                        id: '1d7fa68229fb4baa8bbb60ac0ccf86de'
                    }
                    demo_device_vms_lax_0101: {
                        table: 'x_2362746_sentinel_device'
                        id: '95fa2cb105a345faaae6537c14414ba1'
                    }
                    demo_device_vms_sfo_0101: {
                        table: 'x_2362746_sentinel_device'
                        id: '5dd42c8955e045dca9a715d946681110'
                    }
                    demo_group_soc: {
                        table: 'sys_user_group'
                        id: '9c09f91a6a404cd68d6dee734e1ba85e'
                    }
                    demo_mwindow_evv_dock: {
                        table: 'x_2362746_sentinel_mwindow'
                        id: 'e03d7a52e96d42ac9ade29b85a94e2aa'
                    }
                    demo_rule_door_forced: {
                        table: 'x_2362746_sentinel_rule'
                        id: '3963bf97afed4b4ab2052b0a4b58086b'
                    }
                    demo_rule_door_held: {
                        table: 'x_2362746_sentinel_rule'
                        id: '8b630938c57e43e9aebce88ab4e78494'
                    }
                    demo_rule_invalid_badge: {
                        table: 'x_2362746_sentinel_rule'
                        id: '3a166b1b99ca4925a62b7ffcd257c92f'
                    }
                    demo_rule_motion: {
                        table: 'x_2362746_sentinel_rule'
                        id: 'c71b6220328048e4b2097322f74c482b'
                    }
                    demo_rule_tamper: {
                        table: 'x_2362746_sentinel_rule'
                        id: '09eb260b99324b70b57420b81d438928'
                    }
                    demo_site_atl: {
                        table: 'x_2362746_sentinel_site'
                        id: '4e9f70219471403fa43d53323c30fce6'
                    }
                    demo_site_aus: {
                        table: 'x_2362746_sentinel_site'
                        id: '192f7920a7374a7b95fca76240dd538c'
                    }
                    demo_site_dal: {
                        table: 'x_2362746_sentinel_site'
                        id: 'b7e0b71df7604eb2bad72b2cc0344806'
                    }
                    demo_site_dc: {
                        table: 'x_2362746_sentinel_site'
                        id: '047cdccd7b464c65a7a70874cdb522a2'
                    }
                    demo_site_evv: {
                        table: 'x_2362746_sentinel_site'
                        id: '79b5e047b945410ea495ea3cc05135b8'
                    }
                    demo_site_ewr: {
                        table: 'x_2362746_sentinel_site'
                        id: 'fca53f507f364a799a9cd01a96351762'
                    }
                    demo_site_fwa: {
                        table: 'x_2362746_sentinel_site'
                        id: '9426f4b488cf41deaaa364ae216cb19c'
                    }
                    demo_site_hq: {
                        table: 'x_2362746_sentinel_site'
                        id: 'ea532de3337c41f9a887539ea436e675'
                    }
                    demo_site_ind: {
                        table: 'x_2362746_sentinel_site'
                        id: '70d51c2a38104e9a99dd2e42ef396a62'
                    }
                    demo_site_lax: {
                        table: 'x_2362746_sentinel_site'
                        id: '25f976572ec44736bc48fdc3aeb7c90f'
                    }
                    demo_site_sfo: {
                        table: 'x_2362746_sentinel_site'
                        id: '188fd46aff414df1b617faf37c480c96'
                    }
                    demo_site_wh: {
                        table: 'x_2362746_sentinel_site'
                        id: '9e83557640064927ab52e5e374d5faea'
                    }
                    event_correlate: {
                        table: 'sysevent_register'
                        id: 'ada580f6027d44b1bb2fbe5a9ae16183'
                    }
                    event_health_check: {
                        table: 'sysevent_register'
                        id: 'd75fd1a2972f4b3ca051bffa4676c3d1'
                    }
                    flush_ingest_log: {
                        table: 'sys_auto_flush'
                        id: '0a71eb1f6d10404b9aa3ba490e61cfec'
                    }
                    flush_suppressed_alarms: {
                        table: 'sys_auto_flush'
                        id: 'bf19a11c2b2e47e69991be402e21bf58'
                    }
                    job_health_check: {
                        table: 'sysauto_script'
                        id: '177a3c96cfde499283b833cd60aa904a'
                    }
                    mod_alarms_today: {
                        table: 'sys_app_module'
                        id: '487d4ff16d664e1aa197f88f20ea642c'
                    }
                    mod_all_alarms: {
                        table: 'sys_app_module'
                        id: '138824878cb8449684b8ef8d55e7a9ae'
                    }
                    mod_all_incidents: {
                        table: 'sys_app_module'
                        id: 'bc015288e5ef4c239826c83c45349d6b'
                    }
                    mod_combos: {
                        table: 'sys_app_module'
                        id: '80d3a34610b241b093f87f41fde1872a'
                    }
                    mod_dashboard: {
                        table: 'sys_app_module'
                        id: '0d6dd2f5f93f40da815f7130eff61413'
                    }
                    mod_devices: {
                        table: 'sys_app_module'
                        id: '619e37f28ff8449ba97c7084a097f9f3'
                    }
                    mod_ingest: {
                        table: 'sys_app_module'
                        id: '79856f5ca9b04d76a2388fa86764e8c0'
                    }
                    mod_maint_open: {
                        table: 'sys_app_module'
                        id: '4b0a863e583d471f9c25b1c8e10209c9'
                    }
                    mod_mwindows: {
                        table: 'sys_app_module'
                        id: '011de73d0e494ca59a9072befacae161'
                    }
                    mod_offline_devices: {
                        table: 'sys_app_module'
                        id: '0ea18430a3004ab5882efb20124502b9'
                    }
                    mod_open_incidents: {
                        table: 'sys_app_module'
                        id: '7eef05a7bd8e4ddeb306a0fa5d1d09eb'
                    }
                    mod_playbooks: {
                        table: 'sys_app_module'
                        id: '7fc4574e70604793bc51b9cf963ea4bd'
                    }
                    mod_rules: {
                        table: 'sys_app_module'
                        id: 'f739d72b86ce43d59bbad13e52b56059'
                    }
                    mod_sep_config: {
                        table: 'sys_app_module'
                        id: '7a85f6968eb24007a2d8327de3fcc6b3'
                    }
                    mod_sep_health: {
                        table: 'sys_app_module'
                        id: '6aa9c5e3c56449bf82b83a2ae966ea9d'
                    }
                    mod_sep_ops: {
                        table: 'sys_app_module'
                        id: '67380a18cf3d4f0da3866c20ef396451'
                    }
                    mod_sites: {
                        table: 'sys_app_module'
                        id: 'd0c3b7e1ba46424286f59fe4ef568a5b'
                    }
                    mod_steps_pending: {
                        table: 'sys_app_module'
                        id: '98986d1490fe4311b59b418eb9815c34'
                    }
                    notif_p1: {
                        table: 'sysevent_email_action'
                        id: '071f09a0c93940438db6acf47b2c72b3'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'ff4cdd178b634a5bbd1b58030c7da76e'
                    }
                    pb_coordinated: {
                        table: 'x_2362746_sentinel_playbook'
                        id: '1333758703f54ff7a5bf35ace1227db3'
                    }
                    pb_device_offline: {
                        table: 'x_2362746_sentinel_playbook'
                        id: 'a0900d96cf3b40379d4428bc0acb2cbe'
                    }
                    pb_door_forced: {
                        table: 'x_2362746_sentinel_playbook'
                        id: '7cf67af911274daa915f3a8fac07f56f'
                    }
                    pb_door_held: {
                        table: 'x_2362746_sentinel_playbook'
                        id: 'a313ae2b232e4e5fb7465a4cc8556263'
                    }
                    pb_invalid_badge: {
                        table: 'x_2362746_sentinel_playbook'
                        id: 'bae94732dddd45a39f9d0a439d9bc39c'
                    }
                    pb_motion: {
                        table: 'x_2362746_sentinel_playbook'
                        id: 'ada7fbc3c0ff47f29dcdb592acd90510'
                    }
                    pb_tamper: {
                        table: 'x_2362746_sentinel_playbook'
                        id: '5c019f898e5c4e2ba0dd3b3e2fd59a78'
                    }
                    prop_ai_endpoint: {
                        table: 'sys_properties'
                        id: '96cd6d8b11774701a6b525d85c91edab'
                    }
                    prop_ai_model: {
                        table: 'sys_properties'
                        id: '7a03f822ec734e7281d129aaf8cfe9e2'
                    }
                    prop_demo_mode: {
                        table: 'sys_properties'
                        id: 'd5171525bb154bc48951d0262711e25e'
                    }
                    prop_flap_limit: {
                        table: 'sys_properties'
                        id: 'fe5a53ddbc454d65873ac1d1d245f20b'
                    }
                    prop_webhook_mode: {
                        table: 'sys_properties'
                        id: 'c990469050754dd0854339e3bd342393'
                    }
                    prop_webhook_window: {
                        table: 'sys_properties'
                        id: '59e6de6897004db485d695fbd234f4ee'
                    }
                    rl_device: {
                        table: 'sys_ui_related_list'
                        id: 'bd8aba3db28342b8a2aa612e0d8e2ad2'
                    }
                    rl_device_alarms: {
                        table: 'sys_ui_related_list_entry'
                        id: '6251d6ea1bd64b0190a8d549cc4c1fed'
                    }
                    rl_device_maint: {
                        table: 'sys_ui_related_list_entry'
                        id: '156d6dcf237444208eb7583fa03974a7'
                    }
                    rl_incident: {
                        table: 'sys_ui_related_list'
                        id: 'c1da3a5766a442d6877cf00a07e7f0b6'
                    }
                    rl_incident_alarms: {
                        table: 'sys_ui_related_list_entry'
                        id: '1c7b9bea85c4473bac8e70873ce0204e'
                    }
                    rl_incident_children: {
                        table: 'sys_ui_related_list_entry'
                        id: '1fa3503e501a4e929399ec28edcf1438'
                    }
                    rl_incident_steps: {
                        table: 'sys_ui_related_list_entry'
                        id: '24c0d159106a4c7aa355ce877e528415'
                    }
                    rl_site: {
                        table: 'sys_ui_related_list'
                        id: '35de1a6c26434df8b0f4958e29405ae6'
                    }
                    rl_site_devices: {
                        table: 'sys_ui_related_list_entry'
                        id: '703460a782534c33aa0547afd2f8bf16'
                    }
                    rl_site_incidents: {
                        table: 'sys_ui_related_list_entry'
                        id: '3d3948f8abd646999501740f94cf05d5'
                    }
                    sa_correlate: {
                        table: 'sysevent_script_action'
                        id: '6b5168611e994aa78655c394ae1234c9'
                    }
                    sa_health_check: {
                        table: 'sysevent_script_action'
                        id: '09a526df80a04d6e8109dd8c6b9246e6'
                    }
                    sentinel_api: {
                        table: 'sys_ws_definition'
                        id: 'ed5ca0879a354d5e9a1f2a18b9d793b6'
                    }
                    sentinel_api_get_dashboard: {
                        table: 'sys_ws_operation'
                        id: '03d4deafd93c4071ad5cbdf95faa6c67'
                    }
                    sentinel_api_post_alarms: {
                        table: 'sys_ws_operation'
                        id: 'a1e13e84d06e46049afbaa5cbe1a1973'
                    }
                    sentinel_api_post_demo_history: {
                        table: 'sys_ws_operation'
                        id: 'd93a5783a1da4b2b9ca38777b6470370'
                    }
                    sentinel_api_post_demo_outage: {
                        table: 'sys_ws_operation'
                        id: 'd6ea04da25564c0bb7f01f80b8609fbe'
                    }
                    sentinel_api_post_demo_reset: {
                        table: 'sys_ws_operation'
                        id: 'fef25e5a0ab34152a782c4fc1479568d'
                    }
                    sentinel_api_post_health_check: {
                        table: 'sys_ws_operation'
                        id: '7c4d5706e32b49118eacab035652e46f'
                    }
                    sentinel_api_post_heartbeats: {
                        table: 'sys_ws_operation'
                        id: '2e1f1d4690a144968d4f35f9d2b3674e'
                    }
                    sentinel_api_post_native: {
                        table: 'sys_ws_operation'
                        id: '7fc493e6a8bf4b3bb7d309ddb67ec3a7'
                    }
                    sentinel_api_post_step: {
                        table: 'sys_ws_operation'
                        id: '49045ae3862f4dbbb29123c0846c95fa'
                    }
                    sentinel_api_v1: {
                        table: 'sys_ws_version'
                        id: '71c952685e7a4bceb922d23d46d2bf71'
                    }
                    sentinel_app_category: {
                        table: 'sys_app_category'
                        id: '14981601e8ba41a49deecf33fab26316'
                    }
                    sentinel_menu: {
                        table: 'sys_app_application'
                        id: '00c83ab7418348fd8b73e1afbe15c192'
                    }
                    sla_p1_resolution: {
                        table: 'contract_sla'
                        id: 'fb70d0a8338940d2a36dda045c9bf21a'
                    }
                    sla_p1_response: {
                        table: 'contract_sla'
                        id: '2582ada0ef694c37b3825a1617e84dc4'
                    }
                    sla_p2_response: {
                        table: 'contract_sla'
                        id: 'fcfd965c02b14a4cb02f6e00b83f2293'
                    }
                    src_server_ai_llm_ts: {
                        table: 'sys_module'
                        id: 'fa338241f08742dd9d4ba6ae048d8b64'
                    }
                    'src_server_ai_llm-call_ts': {
                        table: 'sys_module'
                        id: '7837fd464c824c9c9df74e8510ed83f9'
                    }
                    'src_server_api_alarm-api_ts': {
                        table: 'sys_module'
                        id: 'a2da481d6de14ff9ad29028413649bed'
                    }
                    'src_server_api_dashboard-api_ts': {
                        table: 'sys_module'
                        id: 'ae4b8e09961a449689ab2418faf557a5'
                    }
                    'src_server_api_demo-api_ts': {
                        table: 'sys_module'
                        id: '09d30d97213f4f05acba8db210daf299'
                    }
                    'src_server_api_health-api_ts': {
                        table: 'sys_module'
                        id: 'f162ca0d6b684af7b1edc13b7f437e37'
                    }
                    'src_server_api_ingest-log_ts': {
                        table: 'sys_module'
                        id: '90522d65a19a49cdaa4b43c703b719db'
                    }
                    'src_server_api_playbook-api_ts': {
                        table: 'sys_module'
                        id: '9db2659b62e547e8beff9a84b4ee9ac2'
                    }
                    src_server_api_types_ts: {
                        table: 'sys_module'
                        id: '8c299fad66ec4b18ba3867a9bd3df40b'
                    }
                    'src_server_business-rules_close-incident-alarms_ts': {
                        table: 'sys_module'
                        id: '53e70a63a9764d7a9af5ff05f805900e'
                    }
                    src_server_cmdb_rules_ts: {
                        table: 'sys_module'
                        id: '08de93c6195246a99cd28bbfa37a5cc5'
                    }
                    src_server_cmdb_sync_ts: {
                        table: 'sys_module'
                        id: '7618455538204cdba0a6924300b8f3c6'
                    }
                    src_server_correlation_actions_ts: {
                        table: 'sys_module'
                        id: '48fba564119941eebc6a1b4a3c617b38'
                    }
                    src_server_correlation_engine_ts: {
                        table: 'sys_module'
                        id: '7505d57824214f8389959f37bf869bcd'
                    }
                    src_server_correlation_rules_ts: {
                        table: 'sys_module'
                        id: 'fa2fa8bfcf80440095cecfb474999ce5'
                    }
                    src_server_demo_history_ts: {
                        table: 'sys_module'
                        id: 'b7159430524946afb16741bb469aebec'
                    }
                    src_server_health_actions_ts: {
                        table: 'sys_module'
                        id: '3cdf70809b9f4b1c804c3c836dbbdb55'
                    }
                    src_server_health_health_ts: {
                        table: 'sys_module'
                        id: 'a3cecfe2d6d948dbaa8207e2924ecb9c'
                    }
                    src_server_health_rules_ts: {
                        table: 'sys_module'
                        id: 'cceb295a1b3a40f7bf30ca729518514c'
                    }
                    src_server_integrations_adapters_ts: {
                        table: 'sys_module'
                        id: '5010da3190f146babbea9ea4417c4057'
                    }
                    src_server_playbooks_playbooks_ts: {
                        table: 'sys_module'
                        id: '3b9600f112df4ed08a448916dbe02aae'
                    }
                    src_server_playbooks_rules_ts: {
                        table: 'sys_module'
                        id: 'cc9333f77fc242d38fd470253abf62aa'
                    }
                    src_server_security_hmac_ts: {
                        table: 'sys_module'
                        id: '619406eb9d4e48e2a5d9ad7057d6bd0b'
                    }
                    src_server_security_webhook_ts: {
                        table: 'sys_module'
                        id: '60d721f70ef44d1c8627d0714bc0b658'
                    }
                    ua_run_health_check: {
                        table: 'sys_ui_action'
                        id: '8a5fef98654744bd9ef9dec8f3cda760'
                    }
                    xsp_hw_create: {
                        table: 'sys_scope_privilege'
                        id: 'b8e70ed0f06842d7be9743854edc879a'
                    }
                    xsp_hw_read: {
                        table: 'sys_scope_privilege'
                        id: '3075a562243e4e01b79bd50897c9a30a'
                    }
                    xsp_hw_write: {
                        table: 'sys_scope_privilege'
                        id: '3f4395969d554cc8bdd5d27e08b06fd2'
                    }
                }
                composite: [
                    {
                        table: 'sys_variable_value'
                        id: '00d1043630454fe69e4a2bc41af58a83'
                        key: {
                            document_key: '10a4916a11ca4c02858a2539c7933563'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '00f4febc2ea1409bac9b2c7185fb2764'
                        key: {
                            sys_ui_section: {
                                id: '8110a4b8c067490096f4450768b19efc'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Security Incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'site'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '010b0555d6604daa9c0ca7999ba65c6e'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'suppression_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0117d2039eca419d9478e573d7094233'
                        key: {
                            document_key: 'da30e25cc1004ebd8fa45e2bf6e41b15'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0129a7194fea4ebfa5e6a6b2ff7bf6c1'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'alarm_type'
                            value: 'door_forced'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '015f0bb51e67471b8042aa23b99c23af'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'incident_priority'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '018b12caaf784fd18c1ea2641edbb811'
                        key: {
                            sys_security_acl: '4d18a51ecf4b42ea969ba8b90ac93d0f'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '0246e65ece32478e8144c4345752c74d'
                        key: {
                            sys_ui_form: {
                                id: '89269ad62da14200803cd525e9435d0d'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '8110a4b8c067490096f4450768b19efc'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Security Incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '024e00a1df0743d38d3e841d6c9d832a'
                        key: {
                            document_key: 'af87573592a5432faa760ac2278885a2'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '026ab119d6a842388af039deb4026c30'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'external_event_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '043511b1cce049269fe5438f59bcdb0f'
                        key: {
                            document_key: 'cd7e72fa262f4ecf83c597f7ff29979b'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0446a4297e184a6ca919dc327b1a8d95'
                        key: {
                            document_key: '535a8bc59cb74e299e9b39aeda9b9bb9'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0454463737a44c8983418bea81786ea4'
                        key: {
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'correlation_rule'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '04cc5a7cbbd74637b071a6d3d3d79182'
                        key: {
                            test_suite: 'ba9f77b3c4414bb68228e39adcb6243e'
                            test: 'e5fb8bdef61a46c89c92b7355e386480'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '053ae329b2064501941de69bcc037e5d'
                        key: {
                            document_key: 'ebcf046193074a34a12e9025ba083de9'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '0597fe1671a749db8b6a46eac11152ee'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'time_condition'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '061dc6194ffc4d6ead7100b947eb3803'
                        key: {
                            sys_ui_form: {
                                id: 'd24cbe8727304ed5bf9f81a669f7737e'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '9d8e4d4252fb46a4a5b391537cb02f09'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Health'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0642ca11ed19490e99d13cf2aa382e11'
                        key: {
                            sys_security_acl: '8ce8e397fd784ac1ab6cc4271026b7aa'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '06d6d171a8254d438ca8456ed2104f38'
                        key: {
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '071ab647d2f24072b155610ef11061a1'
                        key: {
                            sys_ui_section: {
                                id: 'ce9b6db6adc44fbcb025ee6bb7cbc8b3'
                                key: {
                                    name: 'x_2362746_sentinel_mwindow'
                                    caption: 'Maintenance Window'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'device'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '085500d228bb4cb59943b0b76228e08e'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'group_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '08e1fca8c8614fa0ba73c9886306c417'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            element: 'site'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '09680128b7764dc8833aab2e4c0bd5ef'
                        key: {
                            sys_security_acl: 'b4560cdc5a35412f8cc410c4ca9e5fa0'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '09681cacf56146aca9c853689021b522'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'state'
                            value: 'new'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '09afd7faf30f4a5fb720eb15d792e4d8'
                        key: {
                            document_key: '1544ed760e364a7b8ebc2c5c9443258e'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '09c587e5082c4cda843164fbe7600ded'
                        key: {
                            document_key: 'ea5acd3e8535401aa6b9f6da60a8a0a8'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '09e1e4f3956744728d5eed8e184e5939'
                        key: {
                            role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                            contains: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '09fee6f946b54d16b7fe451aa981a6eb'
                        key: {
                            name: 'x_2362746_sentinel.admin'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '0aa220d7aa2e4d21865944be20eeb9ed'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            caption: 'Site'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0bbd2f434b48418c83942156ea8b8077'
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'security_incident'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '0c2e0f006bee4086b3469d16308f3a38'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'alarm_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0c2f7ad22af54da8a72d1c0f67b50060'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0c3e0a2fa1f84eb38af4146ca3fed4a3'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'security_incident'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0c48ad7080904113bcff6d2cf489b0d3'
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0c4ca17b9258447ba9b654127b68f224'
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'code'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0c70b75a2df245e1824f89b33dcafcda'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'playbook'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0c80eb5f257b4d3da973a28913814fa9'
                        key: {
                            sys_ui_section: {
                                id: '8110a4b8c067490096f4450768b19efc'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Security Incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'alarm_type'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0cb7173ae7594aabb8226f7f586b937c'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'window_minutes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '0cc5ed71ecd045d793f54d1a67645efc'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0de5d63b845c4c45addf5c6d345b77dd'
                        key: {
                            sys_ui_section: {
                                id: '4489c839d2e0473bb7c4718f2ac40723'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Maintenance Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0e3a09e01f3d4875a4bacc284e69c130'
                        key: {
                            sys_security_acl: '085ad0be79204058a943149d50fb4755'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '0e7b23e0c9a549e383113655f486a7c5'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            caption: 'Alarm Event'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0f13f0ffadaa44b38aa25159f0422bd6'
                        key: {
                            sys_security_acl: '1ce1a8d18f5743c48fab30b328af80f8'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '0f5b8aca3ad945b5b7b9e1b98941122f'
                        deleted: true
                        key: {
                            endpoint: 'x_2362746_sentinel_incident_manager.do'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '101d394307554d7095238f13de985077'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'escalate_priority'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '102691497489402488dea23a914a8dc2'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '111aad5833f54021b42277b5b20e1cd5'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'alarm_count'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1153d8c031c04e4b803a91a9c95feaeb'
                        key: {
                            sys_ui_section: {
                                id: 'ce9b6db6adc44fbcb025ee6bb7cbc8b3'
                                key: {
                                    name: 'x_2362746_sentinel_mwindow'
                                    caption: 'Maintenance Window'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'end'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '11898e55020d4c9c90f9b02e6343245c'
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '118f0f2c3c424a6b849f0b15026d73a3'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '11c478ece00e49a19ce88afa307f4964'
                        key: {
                            sys_ui_section: {
                                id: '3ad45143a8694471b5c8190a9ee6e2c1'
                                key: {
                                    name: 'x_2362746_sentinel_ingest'
                                    caption: 'Ingest Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '12f80e3b525d446090b9c111f2587a3c'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'escalate_priority'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '13265fdf4df746c79fcfd9f2cc434235'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '13a5633adc4246c4917c9d914792c003'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '13e6db157b4f4eefb72827d04be256cc'
                        key: {
                            sys_ui_section: {
                                id: '8110a4b8c067490096f4450768b19efc'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Security Incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '13ef78fe64ae4ad9974f030f951de7d8'
                        key: {
                            sys_ui_section: {
                                id: '9d8e4d4252fb46a4a5b391537cb02f09'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Health'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'last_heartbeat'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '13ffba06552543209a043683f179d48e'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'device_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '14184477b4d6432ea114fb4382fc1def'
                        key: {
                            document_key: 'e7c53cf5312742afa978a4e28e5c82e2'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '14237ef2b2a04ba9b41332ae9ee21677'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '151e04f6cad948b0a113066fb220198f'
                        key: {
                            test_suite: 'ba9f77b3c4414bb68228e39adcb6243e'
                            test: '084104d87fa34b60a1cb8db2ac990d6c'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '15351d0583e14f248bcfa2261dcc2d97'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'event_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1587a8d120d44ecab59c08a3b1b10202'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'raw_payload'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1633d2c5fc9745e48593986083d79bdf'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'rejected'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '163d3896950b4e1da37992de6241cac8'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'severity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '16504aca84984aa089c8dffe8b3933e7'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1676d8c241444ce38b6db4312f5dc00f'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'suppression_reason'
                            value: 'maintenance_window'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '17629263763a4313b216d09645393d4d'
                        key: {
                            sys_ui_section: {
                                id: '4489c839d2e0473bb7c4718f2ac40723'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Maintenance Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1789687e1444461b80a2a0e5ed040994'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'second_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '17ec074464c440ce95d1e5f6641496f0'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'severity'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '184fdaa66fc14a3aaf1108cc621f4776'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '187752bdfddd49268ea6037681414cbe'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '18a2e02613d54d30ab85681ee5d401f1'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1906b8fde4184e4a8bd3872e63eb537b'
                        key: {
                            sys_ui_section: {
                                id: '3ad45143a8694471b5c8190a9ee6e2c1'
                                key: {
                                    name: 'x_2362746_sentinel_ingest'
                                    caption: 'Ingest Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'created'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '1907afc7422c4a3a97b5595a3096f657'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1986c567204949b4bb8addb6cfd5d657'
                        key: {
                            document_key: 'd887c69057b940a9aae578af1e4deb40'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '19bf03f1c15544ce86ae44ef60989ac2'
                        key: {
                            sys_ui_section: {
                                id: '8110a4b8c067490096f4450768b19efc'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Security Incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '19c184d609a549df9e9dc7052f4eaa79'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'site'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1a1e1408dc674e3e96f31f0e6ed04cf1'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'ip_address'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1a590425c528437aad32a0e2e3f3b347'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '1b45fceac0c5488f9e0e8166f7c1ddc6'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'device_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1ba856f9719242c7865ae5e89bb3730f'
                        key: {
                            sys_ui_section: {
                                id: 'd604beda2a244cd693870517f3e993e9'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Device'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'source_system'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '1c279e6258b248bdb4d48b49c99b3749'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1c679f5f2a4543529cb7022a6cc35f70'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'first_type'
                            value: 'motion'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1cecc7966db44cc0b7ee73fedd585d39'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1d143553ead14368a867a8cb2428249e'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1d712bdea8ae4153af1392df49b35229'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1dadced7b4db48f2b92cb8153a6fddf3'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'group_by'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '1df5a6d5cdf347f6bbbc2adb5eef59fa'
                        key: {
                            document_key: '10a4916a11ca4c02858a2539c7933563'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1e00aaa1649242188d67c936792fb636'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'incident_priority'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1e3c5c2f83d640eda9a43f315ee618d4'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1e898183d6794776a5fee3b5c00b4bbf'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            element: 'device'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1f5f10726ab0474280df0353ab85a8ee'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'incident_priority'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2154b5dfef8e496f9ad6e7fdc64aa713'
                        key: {
                            document_key: '8bf08e5a3faa4bd5a5e282dfd54338b6'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '22467829a1e14ae8b6467469059e3bc8'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            caption: 'Correlation Rule'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '22651f3bb4d341aeb6a38b4e36d98199'
                        key: {
                            document_key: '10a4916a11ca4c02858a2539c7933563'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '234ebfb600c74d8bae890d408a311d7c'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2364bed4cb29489caa3bb3fdbdf27278'
                        key: {
                            document_key: '8bf08e5a3faa4bd5a5e282dfd54338b6'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '24498d81d2a64589ae313400a7572430'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'order'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2461635ba56643a1aa570ee5efc5ee11'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'alarm_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2467985a0e5949c38b8fb70c7b792828'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'alarm_type'
                            value: 'door_held'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '249f85a61c15492992176024cf081dd9'
                        key: {
                            sys_ui_form: {
                                id: '89269ad62da14200803cd525e9435d0d'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '3a56d011ab9c4d70974e2df297d81a93'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Response'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '24d04409c1a440a8964e9d20d5911690'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'order'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '251d1d0bdc084d53bc0e69e1256a3d56'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '257dcfa78b1449048678be2218b19eec'
                        key: {
                            sys_ui_section: {
                                id: '562f88a199de4568ae1ac8efc41bad19'
                                key: {
                                    name: 'x_2362746_sentinel_combo'
                                    caption: 'Coordinated Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'second_type'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2583aadfbe70439fa93c784937616ab2'
                        key: {
                            document_key: 'ca582317033e4433a18133396b7eb758'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '25b7af09cbe846138f371a059144c72d'
                        key: {
                            sys_ui_section: {
                                id: '4489c839d2e0473bb7c4718f2ac40723'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Maintenance Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '260885ea9abe4d5d874e6057c29d55df'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            element: 'reason'
                            value: 'flapping'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '268847b2a97d4067bb1129fdb9c1e2e3'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'threshold'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '26e6a742743e494eacd07159d40af011'
                        deleted: true
                        key: {
                            application_file: '2ae1b681068a4d66b1730f8c0ff26a90'
                            source_artifact: '38e964e10aa641e9a6a76a15a5e229fa'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '273b15dcc3d7468cb115aff095843624'
                        deleted: true
                        key: {
                            application_file: '4144ad68fa024f41a7dc2927c06f9d5f'
                            source_artifact: '38e964e10aa641e9a6a76a15a5e229fa'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2779b805f9ab46c4abcdec16513a4ed4'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'risk_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '27988743864144ca93ce216bc96f7a67'
                        key: {
                            document_key: '9f92ea3fa65f4940a723511583d00b6e'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '27d066ded330479f93621991f8700419'
                        key: {
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'parent'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '28d3088f1b2f4c2d91724fa105da5eb9'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'alarm_type'
                            value: 'door_forced'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '294da926350b48a2a4748d327d02c3f1'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'security_incident'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '29a7c1e73c5b4236997a446e605d406c'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '29e9bc5e5ae54f31b4301243c901658b'
                        key: {
                            sys_ui_section: {
                                id: '3a56d011ab9c4d70974e2df297d81a93'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Response'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'playbook'
                            position: '1'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '29feb97058db4cdaa6a0cec3cd12a839'
                        key: {
                            application_file: '2ae1b681068a4d66b1730f8c0ff26a90'
                            source_artifact: '829cebfa7fc545e48e893ea18c528f09'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2a267865bdcc4a368d7c9828ed755e17'
                        key: {
                            sys_ui_section: {
                                id: '3ad45143a8694471b5c8190a9ee6e2c1'
                                key: {
                                    name: 'x_2362746_sentinel_ingest'
                                    caption: 'Ingest Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status_code'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2a647b339a1c47ab87db60205297fa38'
                        key: {
                            document_key: '7e55431851a54f35b0928a78d952f544'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '2ae1b681068a4d66b1730f8c0ff26a90'
                        key: {
                            name: 'x_2362746_sentinel/main'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b004adf69ff41a28f232a0b06c73a7e'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2bcbb1df6f8a4735b0ef4254643c869a'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'second_type'
                            value: 'door_held'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2bd8dd41517c443682282e89635b17d3'
                        key: {
                            sys_ui_section: {
                                id: '4489c839d2e0473bb7c4718f2ac40723'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Maintenance Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2bf362fd6b1a4d7aa601ff33f8458f86'
                        key: {
                            document_key: '9f92ea3fa65f4940a723511583d00b6e'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '2c7572a4578b4727818a44a62911703b'
                        key: {
                            name: 'x_2362746_sentinel.operator'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2cc8bf88254343dc83b49f94bc712d47'
                        key: {
                            document_key: '8bf08e5a3faa4bd5a5e282dfd54338b6'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2ce8fc1e94b340a3a5a38b58ecc6406d'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '2cf0387fd191436cbc1f08c4e48de101'
                        key: {
                            document_key: '865e72005200470b9f5ded5d1c291892'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2d3d34395f1f4036aa92b7e33d93c0d9'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'combo_rule'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2d4974abfc07480b9a3ea5d66b1b7949'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'alarm_type'
                            value: 'motion'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2d9cb3f2a41c4dbfaf0a1b7a4b20ddd3'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'device_type'
                            value: 'panel'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2f33933094f44d93bab66e30bbdcec70'
                        key: {
                            sys_security_acl: '6cef723fef204e91b881148698e836e6'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '2ffe176694e64dc294ac5e8a092f36b3'
                        key: {
                            category: 'x_2362746_sentinel_incident'
                            prefix: 'SSI'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3017aba0de054fafb637736b7db9a214'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'duplicate'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3054a3720c4f41efaee8124150761dea'
                        key: {
                            document_key: '535a8bc59cb74e299e9b39aeda9b9bb9'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '307025e6115840b2a3587136e11d8825'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '30a5ab7fe9cb4cdf9fb13801ca1b50bb'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'alarm_type'
                            value: 'invalid_badge'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '313d51a9dd794e2788a8d8db59a583da'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3196212845e84af6969776d652af8281'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            element: 'offline_since'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '31feb3311f2948498a1742c53cef9795'
                        key: {
                            sys_ui_section: {
                                id: '3a56d011ab9c4d70974e2df297d81a93'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Response'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3231a6afac5546439eccd6bcfb668c51'
                        key: {
                            sys_ui_section: {
                                id: 'b41c2f9933894a149f3b0ae6f85d6cd0'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Raw Payload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'raw_payload'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '3240d0942107473e99b1f8588085bf98'
                        key: {
                            sys_ui_form: {
                                id: 'd24cbe8727304ed5bf9f81a669f7737e'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'd604beda2a244cd693870517f3e993e9'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Device'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '32ac9bf4bde349c5bc5fddccf2f5d023'
                        key: {
                            sys_ui_section: {
                                id: '8110a4b8c067490096f4450768b19efc'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Security Incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '32cb5e745e044fd782da4d2b310a99f4'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'alarm_type'
                            value: 'invalid_badge'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '337ee30883934010b4c90f45ecd168a1'
                        key: {
                            document_key: '535a8bc59cb74e299e9b39aeda9b9bb9'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3419f4bad7da432c96a28e9712d2ce7d'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'alarm_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '347d1fe8e1174098a80c674307da7fa2'
                        key: {
                            document_key: '865e72005200470b9f5ded5d1c291892'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '3491b0bbb50c4cbca365ee6a3e00f414'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '35509669316b47e9911fa2dac35944c2'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'device'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '35564fe500c54140a9aebe28d57aa1cb'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '35653dde18ce413fb56cdb47f51f8e73'
                        key: {
                            sys_ui_form: {
                                id: 'b20ea13e0f124d849b04993cee7628a8'
                                key: {
                                    name: 'x_2362746_sentinel_mwindow'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'ce9b6db6adc44fbcb025ee6bb7cbc8b3'
                                key: {
                                    name: 'x_2362746_sentinel_mwindow'
                                    caption: 'Maintenance Window'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3567662366d64940a74783dbccb0e45d'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'alarm_type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '360fe713348941a2ab1db8bf4e98861b'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'severity'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '36256fac218a4cad8766562615e2f5a1'
                        key: {
                            document_key: '372424f6040f4d66a6ae62d7f7376699'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '367bc35f9ff549afb6a873814bf76543'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'second_type'
                            value: 'invalid_badge'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '36f03d42bbbd4c1795b8ec8e700af345'
                        key: {
                            document_key: '7e66c632395444bbbd310a077a4d84b4'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '375ea594268645ab98a2c3632b28ff7a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '8110a4b8c067490096f4450768b19efc'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Security Incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '376439ca4f4f471d8e8bbee5fbee9e7f'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3782d4f20dd740fdbaceb2b179c807e6'
                        key: {
                            document_key: '7e66c632395444bbbd310a077a4d84b4'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '37bb3729c1e74fca9a3c1bd8931f7996'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'second_type'
                            value: 'door_forced'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '37edcd0349fe42edb005bb222da64e60'
                        key: {
                            document_key: '7e66c632395444bbbd310a077a4d84b4'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '38e964e10aa641e9a6a76a15a5e229fa'
                        deleted: true
                        key: {
                            name: 'x_2362746_sentinel_incident_manager.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '38ffacee1fc54959857fc176c1f311ea'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'alarm_type'
                            value: 'motion'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3901aa92a9804c06b5680cace382a450'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'suppressed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3981dc63dc8b41b7909a1a8d1de021f9'
                        key: {
                            document_key: '865e72005200470b9f5ded5d1c291892'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '399ae3016a3c4aea891a7703676258c5'
                        key: {
                            sys_ui_section: {
                                id: '3ad45143a8694471b5c8190a9ee6e2c1'
                                key: {
                                    name: 'x_2362746_sentinel_ingest'
                                    caption: 'Ingest Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '3a56d011ab9c4d70974e2df297d81a93'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            caption: 'Response'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3aa50324968f49d28d109a7e171af10b'
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '3ad45143a8694471b5c8190a9ee6e2c1'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            caption: 'Ingest Log'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '3b0f1179fa874e6c9899e9aff5fe9ec6'
                        key: {
                            category: 'x_2362746_sentinel_alarm'
                            prefix: 'ALM'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3be18433d01843d5af2f57117e3e7f61'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'source_system'
                            value: 'access_control'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3be235373e304846bc5d18761dfe4780'
                        key: {
                            sys_ui_section: {
                                id: '4489c839d2e0473bb7c4718f2ac40723'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Maintenance Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3c3fefed0ba749c2b4c9ef615e77efb7'
                        key: {
                            sys_security_acl: '926979942dd24c1cad4868ddb7b408cd'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3c46324e5d14471290358a0a5c13789d'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'summary'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3c5bbdf90dc243ada988c18960d09811'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'city'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3c83493e21884148ba13936d05f0d7cd'
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3cb606266751480baf9daaf3756f27f3'
                        key: {
                            document_key: 'd887c69057b940a9aae578af1e4deb40'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '3dbac7bba78149b6ace1e1e94fb9fe54'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3e2611c8c3a741f4ba1036288fdae074'
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'utc_offset'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3e3d5a95e8f64dae9e7d846dbbfc3bc0'
                        key: {
                            sys_security_acl: 'cef7ebb8a7b44786bebe6de01465f510'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3e572a89e4d44e43af145e2f0b9690aa'
                        key: {
                            document_key: '9f92ea3fa65f4940a723511583d00b6e'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3eaf7d429a1c41c59843ab499abc84cb'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '3ee2c76154d64060b5962cf6d3023511'
                        key: {
                            document_key: '9f92ea3fa65f4940a723511583d00b6e'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '3fcbc5bfcaf549168c450ee81e3e75ea'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'security_level'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4040b8e31e03402f8cb19798acae993d'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'alarm_type'
                            value: 'door_held'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4052f07073db44778b0bdc722407b8d0'
                        key: {
                            sys_ui_section: {
                                id: 'ce9b6db6adc44fbcb025ee6bb7cbc8b3'
                                key: {
                                    name: 'x_2362746_sentinel_mwindow'
                                    caption: 'Maintenance Window'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '5'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '409bbb89f664452794497ffa35059c84'
                        deleted: true
                        key: {
                            application_file: '49dea32359ae461ea351de97aa15ccf4'
                            source_artifact: '38e964e10aa641e9a6a76a15a5e229fa'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '4144ad68fa024f41a7dc2927c06f9d5f'
                        key: {
                            name: 'x_2362746_sentinel/vendor-react-dom--55da69dc.js.map'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '41b5f9ab5f8a44fbb5b12ebcd03189e6'
                        key: {
                            sys_ui_section: {
                                id: '562f88a199de4568ae1ac8efc41bad19'
                                key: {
                                    name: 'x_2362746_sentinel_combo'
                                    caption: 'Coordinated Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '41e1e736af65497f978dea7f99a19274'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'device_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '41e2a68ea47e4361be0db7d3755011d5'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'time_condition'
                            value: 'any'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4227064587f9443aaa2529b207eded86'
                        key: {
                            document_key: 'da30e25cc1004ebd8fa45e2bf6e41b15'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4282881202be4e8399f1acd0592bb705'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'security_incident'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '42c9bcbb368c49aa90f221bfa4fc8af0'
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'event_time'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '43463e93d62c4be1aa38b4185a28dd0b'
                        key: {
                            sys_ui_section: {
                                id: '3a56d011ab9c4d70974e2df297d81a93'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Response'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'steps_total'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '434af92841914c01a5274f997ee277aa'
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '43583f7c08cc4bc39ed1e6bdaf4e2dbf'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'completed_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '435907e9ec1e44f28175b3b742e3f97e'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'device_type'
                            value: 'camera'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '43eae0c3ecaf440a9de1b9d02a0544c3'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'steps_total'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '4489c839d2e0473bb7c4718f2ac40723'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            caption: 'Maintenance Task'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '44cd367d3bc34a3b9b6b0c328aaee627'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '45596d1533734f64840373dabb9aa671'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'escalate_priority'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '45ee15995cda4fc790eddc07f254997e'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '46732c3a927f4a33bbc6d9041db6ae15'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            element: 'reason'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4678221a863142e3863415ce9eb490dd'
                        key: {
                            sys_security_acl: 'b8e9fba6d0b74021bd3f003155ae10eb'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '46837b65ed274242aaeb906b28eb5c2f'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4693079d7e3945e0b1bcb07d0a31adcf'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            element: 'reason'
                            value: 'degraded'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '46bdc4bd89c540b1b52039bc4eefbe70'
                        key: {
                            sys_ui_section: {
                                id: '3ad45143a8694471b5c8190a9ee6e2c1'
                                key: {
                                    name: 'x_2362746_sentinel_ingest'
                                    caption: 'Ingest Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'received'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '46e612c00375431b802fa87e14518de2'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'alarm_type'
                            value: 'device_offline'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '46f790fa76504e7090c16dd20da7828f'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'event_time'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '46fd51b7264e4b3a8bb4feefc0f07de7'
                        key: {
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'first_alarm_time'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '473d80b8d9434ae5b4ea435596ebf240'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'alarm_type'
                            value: 'motion'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '474722f8b26740e498604148d891fcdd'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '4770d5f4ccb74da588615e77388ebc35'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '47956bf0c83e4d96b222e28249940371'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'priority_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4800cd43aa3d462f8874cea795a73c47'
                        key: {
                            document_key: '9f92ea3fa65f4940a723511583d00b6e'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '487b0772c4dd44acbddbf1fd25b241e3'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'escalate_at'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4899ac83727c4f72a576ffc01af79fb7'
                        key: {
                            sys_ui_section: {
                                id: '562f88a199de4568ae1ac8efc41bad19'
                                key: {
                                    name: 'x_2362746_sentinel_combo'
                                    caption: 'Coordinated Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4913960aab7a4bab8bd93af8d2f4eeda'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '492a8dc1309c48ac95998fe789dd6d6a'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'city'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4976964c938742a5a941cf1c49be903f'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '497f0219a2374646a5588bf3302b4975'
                        key: {
                            test_suite: 'ba9f77b3c4414bb68228e39adcb6243e'
                            test: '7c3a442443df43f481a67474481d62a0'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '49dea32359ae461ea351de97aa15ccf4'
                        key: {
                            name: 'x_2362746_sentinel/vendor-react-dom--55da69dc'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '49fbe792ed4846b0895b4379c4bb781c'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '4a312c02e96b45df99e25616184d57c6'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4a4f7e2902d44f98827e0c7b5b63cdc4'
                        key: {
                            sys_security_acl: '1d6b532e2e44488f8ac50c746d9f199f'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4bb8b73841854cf4b14dcbdca6340179'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'status'
                            value: 'offline'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4bd3cc1f0f494b97955bbb9fe38cee28'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '4bd75c4dd82442dfa4ab44cf378ec66c'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'first_type'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '4be9dd25de764272942f7c538782b129'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'severity'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4bf1631b8b9946b096302f24ce1ff945'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4c4e9c7fbf1547b7a0e4a15c08960540'
                        key: {
                            document_key: '7e55431851a54f35b0928a78d952f544'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4cc0598e787444519ea1c2b1e1b188a7'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4cf212cae93f4c12b809956b16110787'
                        key: {
                            document_key: '10a4916a11ca4c02858a2539c7933563'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4d016269a356415da29cc552f4c8ab87'
                        key: {
                            sys_security_acl: 'd5005c62d19a4332bd422b38832cb172'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4d284c9ce26f4f7c8cc304c9b72cddf7'
                        key: {
                            sys_security_acl: '6e6bb80e287547ad85e012c23d00521b'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4d973735df17452e9998f4e87ddb5d01'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'summary'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4da91ad070d54ac18a2e90174d7888dd'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4daeb434c94c49d79c79bbe0c38c5521'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4deeb3db584d474a8700b738130ba0e0'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'suppression_reason'
                            value: 'flapping'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4e525e06bb3a400fa647ec34ef509254'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4eb56b9d1d984cde8a421bd1053921ac'
                        key: {
                            sys_security_acl: 'b834c044a35d446c8c470518f626ffbd'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4f440de5bf514abf9471c53aaeedddf3'
                        key: {
                            sys_ui_section: {
                                id: '9d8e4d4252fb46a4a5b391537cb02f09'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Health'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4f7b73ba61454bc8b2f65eba06bfa017'
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'support_group'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4f96f0d1d9bf4d42855623f118a735fc'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'alarm_type'
                            value: 'door_held'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4fa2886152f94f6688b6345de5cfc04b'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4fdba6af198e47c5a832e982638a0ea1'
                        key: {
                            document_key: 'ca582317033e4433a18133396b7eb758'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5060fd601e5d432e9bde49f8680704a9'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '50f19657d1854f57ba39ee932f3c594e'
                        key: {
                            document_key: '8bf08e5a3faa4bd5a5e282dfd54338b6'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '51b96a1ec0054977b03e6cfba7556f2e'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            element: 'site'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '520a403620a04c1786e02ceae7ceea78'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5342326ce6114b36b4fa28cee0609703'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5348f5dd0a6546bc805bf760bc620561'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '53c257a96d20408b995ac3f993478e29'
                        key: {
                            sys_ui_section: {
                                id: '3ad45143a8694471b5c8190a9ee6e2c1'
                                key: {
                                    name: 'x_2362746_sentinel_ingest'
                                    caption: 'Ingest Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'incidents_created'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '53e44b3a405443efa3f3472ff409397a'
                        key: {
                            document_key: 'e7c53cf5312742afa978a4e28e5c82e2'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '53fe3054e69f4beb957454c63349a6f1'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'alarm_type'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '544c2ce5a7bd4bf88affe2f9b3b0ed41'
                        key: {
                            application_file: '49dea32359ae461ea351de97aa15ccf4'
                            source_artifact: '829cebfa7fc545e48e893ea18c528f09'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '54adc55550744d51980b109507801924'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '54cf32acfe114e11a982cf05ea0fe53b'
                        key: {
                            sys_ui_section: {
                                id: '8110a4b8c067490096f4450768b19efc'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Security Incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'device'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '5582de8f72a04d0cba7952c9d62a11fe'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            caption: 'Activity'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5624d15f91534df2a1f7f3c87d63a1b5'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'alarm_type'
                            value: 'tamper'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '562f88a199de4568ae1ac8efc41bad19'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            caption: 'Coordinated Rule'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '57170aad960f4bea98e1015e3ceab2db'
                        key: {
                            sys_ui_section: {
                                id: 'd604beda2a244cd693870517f3e993e9'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Device'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'device_type'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '57efe7959e38458ca3b54894979df185'
                        key: {
                            document_key: '6c22e9077f104c2abe36297799766992'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '58cb5cc47f074edbaea667386458824a'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'first_type'
                            value: 'invalid_badge'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '58d64166249e45a3902127f6394aa6bd'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'second_type'
                            value: 'motion'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '58fb6f29837e4d3583b163fc27a5ffeb'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'security_level'
                            value: 'high'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '59531547150a47ab990d8b1d591be090'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '595722601c244175bd9bbb954e97a857'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'alarm_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '595e0125b8f74281ac5507c74de27b9a'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'incident_priority'
                            value: '4'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5998ab6cd6df454d9cef13b37010968f'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '59ed6591f0e34ff28754f7d31dcbcf4f'
                        key: {
                            sys_ui_section: {
                                id: '8110a4b8c067490096f4450768b19efc'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Security Incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assignment_group'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5a180cf5a1c843e3aeac1b8adeb3e4d9'
                        key: {
                            sys_security_acl: 'a0621d321e884cb18bce21febf49908c'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5a66b3e4e4fa45caaaab7f9390053347'
                        key: {
                            sys_ui_section: {
                                id: '8110a4b8c067490096f4450768b19efc'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Security Incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'summary'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5b8e7780473d442c83709f5bf0803b8a'
                        key: {
                            sys_security_acl: 'f52fffee8b104e76b10917e32ec2d77f'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5c433ca28ee9485198e0c3ee61ab4e92'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'step'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5cafa303010845af861385b8f738ac0d'
                        key: {
                            sys_ui_section: {
                                id: '562f88a199de4568ae1ac8efc41bad19'
                                key: {
                                    name: 'x_2362746_sentinel_combo'
                                    caption: 'Coordinated Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5d3aa76fb5bc4b57944bba41a79dc0c7'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'correlation_key'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '5dcb56ea6ac7442b930559af036494af'
                        key: {
                            logical_table_name: 'x_2362746_sentinel_alarm'
                            col_name_string: 'external_event_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5dd2715059c64b218933107ff9154c2a'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'threshold'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5e8bb22e372a4fc3bb622ac55b23daab'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'device_type'
                            value: 'intrusion_sensor'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5ef8918a04a64034996bb7adf5f229a4'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'external_event_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6082759c17124546bac378f654bc7327'
                        key: {
                            sys_security_acl: '07468d10416149ebb6fe9920b7a4aa8c'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '609f24ec286d4d2d85f3e38eb02db7d3'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'priority'
                            value: '1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6110e37d6a4e4faf8d4c87c3007e6508'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'steps'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '611650f531fd48b6bff8cf41c94a4e10'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '61530dac941d488f8d517cde2af3329c'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'alarm_type'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '61ad1e76414d43bb8aefb151379db711'
                        key: {
                            sys_ui_section: {
                                id: '3ad45143a8694471b5c8190a9ee6e2c1'
                                key: {
                                    name: 'x_2362746_sentinel_ingest'
                                    caption: 'Ingest Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'duration_ms'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '627f5e40b4f24db6a29a48c5a1617aba'
                        key: {
                            logical_table_name: 'x_2362746_sentinel_site'
                            col_name_string: 'code'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '62877661e1b0475e9922c8ae7a689a54'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'alarm_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '62ecebaecb32496e9b7f20d4abc5c212'
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '64a29eb584934bf4b38a48ece14f861f'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'playbook'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '64c37a1365794b9aa0c4c53bfa262ecf'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'source_system'
                            value: 'intrusion'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6512548dddfa45b3af14afc977fe723f'
                        key: {
                            sys_ui_section: {
                                id: 'd604beda2a244cd693870517f3e993e9'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Device'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'site'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '65a956fc24e04ee0aed02095f7698169'
                        key: {
                            sys_security_acl: 'eb50231e5c4445bb9d17b295c32bb787'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '65bb4feb4f7241b7917230f4ab291262'
                        key: {
                            document_key: 'ca582317033e4433a18133396b7eb758'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '660cdff76ffd4630b20eee7d1a9e11dc'
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'suppression_reason'
                            position: '8'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '6625b1a6a30d45989a4d202978d35957'
                        key: {
                            name: 'x_2362746_sentinel_device'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6682c6d5e1304da2a437b21211afff02'
                        key: {
                            document_key: 'ebcf046193074a34a12e9025ba083de9'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '671afc4484e9477997b4242dd0925045'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'coordinated'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '673bb495c8e746a19a592083e1da6c8d'
                        key: {
                            sys_ui_section: {
                                id: 'd604beda2a244cd693870517f3e993e9'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Device'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'location'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '674f0018f3e746d38d9a681b2ad1fb95'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'd604beda2a244cd693870517f3e993e9'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Device'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6805cd5eb9cc4c4087e571d7657c7502'
                        key: {
                            document_key: '372424f6040f4d66a6ae62d7f7376699'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '680b27024ee641d9962c64c31eb2a869'
                        key: {
                            document_key: '7e55431851a54f35b0928a78d952f544'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '687a78184cc64600a55240f59496e97c'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'security_level'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '68df557b0d0243a590979d118ccd5d8a'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'correlation_key'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '693d299dfc6e4e5faeab59968068e638'
                        key: {
                            sys_ui_section: {
                                id: '8110a4b8c067490096f4450768b19efc'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Security Incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '69c80cbcdca14b7d97001078a1820d12'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'escalate_priority'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6a18020df77b40b39070a54034c3174c'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'alarm_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6a408e778bdb425583ea2b4730b52f88'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'security_incident'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6aacb0fb424042e0a7af5ba6299082db'
                        key: {
                            sys_ui_section: {
                                id: '9d8e4d4252fb46a4a5b391537cb02f09'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Health'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'heartbeat_interval'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '6ac2f1c77646430da80696f3266e4f97'
                        key: {
                            sys_ui_form: {
                                id: 'f0a6ea684400464e81329b82f4057831'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6b15940dedb74870855b14c75ad06660'
                        key: {
                            document_key: '865e72005200470b9f5ded5d1c291892'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6b1af01bdc8c412886caa18891312444'
                        key: {
                            sys_ui_section: {
                                id: '3ad45143a8694471b5c8190a9ee6e2c1'
                                key: {
                                    name: 'x_2362746_sentinel_ingest'
                                    caption: 'Ingest Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'endpoint'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '6b360190253b4696b85aab2ac0bd5e2e'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6b938b6f68754ff48d049309739811c9'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6bac7659df9640a8aa9967fea5039382'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'first_type'
                            value: 'device_offline'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6c267742647543ea9df31d99fa659518'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'security_level'
                            value: 'low'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6c2dfdb376ce428693416c39f41ae784'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'last_alarm_time'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '6cb8419c143c4d99937cb2bdcc562e04'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6cd8a3a091504bee9fe8577c41142324'
                        key: {
                            sys_security_acl: '9795126dfb03424d9da8c03212812a91'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6d45c2f266ab440aa5a751bb0c4dcb2a'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'code'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '6e2087ce36e3488a9e0f013e79c249bb'
                        deleted: true
                        key: {
                            application_file: 'ad0ff3d8a0eb432481fcd7f0c00289ae'
                            source_artifact: '38e964e10aa641e9a6a76a15a5e229fa'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6e6cd9091ab24717ae1e1155ef9966a6'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'address'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6e92318463724d7893ad6f6b267db361'
                        key: {
                            sys_security_acl: 'acf2a7985eb1421cad311fddf07c6983'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6ee47fd0b2dc40eaaefbfaf55ac0d4bd'
                        key: {
                            sys_ui_section: {
                                id: '3a56d011ab9c4d70974e2df297d81a93'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Response'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '6ef76e6d590e492a830074f5fafa2448'
                        key: {
                            category: 'x_2362746_sentinel_maint'
                            prefix: 'SMT'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6fc13fa1035345589334d889f688e532'
                        key: {
                            document_key: '9f92ea3fa65f4940a723511583d00b6e'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '70fc68bd190543bf97f2d924e778e303'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'incident_priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7275d4f1e1a54ca78e2d9317592b901a'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'incident_priority'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '7308a7eb80a34bcfbe14c7383ec7efb7'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'alarm_type'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '735727dc5cee4747b217c54aed4798b7'
                        key: {
                            sys_ui_form: {
                                id: '89269ad62da14200803cd525e9435d0d'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '5582de8f72a04d0cba7952c9d62a11fe'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Activity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '739e046d08484bf8a17cdff4cac239d9'
                        key: {
                            document_key: 'da30e25cc1004ebd8fa45e2bf6e41b15'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '73b15f99dbdf4dd5937d2111927b3dce'
                        key: {
                            document_key: '865e72005200470b9f5ded5d1c291892'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '73d66e9991f54a2882f9a3868dadb0bd'
                        key: {
                            sys_ui_form: {
                                id: '89269ad62da14200803cd525e9435d0d'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '742daa3489d34030ae259ff03f0e91b7'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'suppression_reason'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '74c679278fe44ebdbceff789261fcadb'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'completed_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '75a489f896f24364b1577a400158666c'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'completed_by'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '75b969e4466d48cd9c9bc212fffd165e'
                        key: {
                            sys_security_acl: '554c2ccaff534375b4881f0f765ca132'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '765d8337f10f4f81a2930c4bd639d8c2'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '6'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '76abbb4880754cc1a372c7d36f50e963'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '76fa1ce53a544c7491b77442f1193cec'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '76fab6c75ef24b28a3d2f995d7fbd742'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'alarm_type'
                            value: 'tamper'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '770dfa2f0275456096b0a1f4e2645880'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'last_heartbeat'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '773ac479d6b64bd6b6c978aeaa7465da'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'support_group'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '774578663dcc4931b63138900ef4fe0d'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '775df34ce4e9403e90753ee18c2b85ae'
                        key: {
                            document_key: '9f92ea3fa65f4940a723511583d00b6e'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '77c53b92b9ed4ce1b3950c7ac59b9120'
                        key: {
                            sys_ui_section: {
                                id: 'f6fed9e8f8864270b022cf1bc91a31c0'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Notes'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '0'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '77d37d7867ef4f65bbef55c04caee122'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '77dc6546e868454eaee2dcf9a33225cc'
                        key: {
                            document_key: '6c22e9077f104c2abe36297799766992'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '789c9de98b7c4d318386f1e942824bdb'
                        key: {
                            sys_security_acl: 'e6ffa12b445e4c068133e082e7a9be21'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '78bfed9921de4687929500dda1cd2545'
                        key: {
                            sys_ui_section: {
                                id: '3ad45143a8694471b5c8190a9ee6e2c1'
                                key: {
                                    name: 'x_2362746_sentinel_ingest'
                                    caption: 'Ingest Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '78d8280bc5194fcabe33557907759e69'
                        deleted: true
                        key: {
                            application_file: '0f5b8aca3ad945b5b7b9e1b98941122f'
                            source_artifact: '38e964e10aa641e9a6a76a15a5e229fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '78df4b21d31a4f90863812b7e30eb0af'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'order'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '793f54066f4346928475aa942190e716'
                        key: {
                            document_key: '535a8bc59cb74e299e9b39aeda9b9bb9'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '7942dda6abf44a65b300b69b18f513a5'
                        key: {
                            name: 'x_2362746_sentinel_site'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '79574b1f4de94e1d8d8944516ad741c0'
                        key: {
                            sys_ui_section: {
                                id: '9d8e4d4252fb46a4a5b391537cb02f09'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Health'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '7a25dec756b744939135de38efee4d6f'
                        key: {
                            sys_ui_form: {
                                id: 'ed3e3a47773046559ef61006d2297222'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '7ab911b6923a48409b3896e7c4e75aba'
                        key: {
                            test_suite: 'ba9f77b3c4414bb68228e39adcb6243e'
                            test: 'b90940e91bb14c51a6e74a95b08b2826'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7ad454f1433c4a1d8bdee4b854ca4cc3'
                        key: {
                            sys_security_acl: 'a41de530969a45ecbd0abac2da65a81e'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7b6d7960a59b4b7a93b4a154a38936b9'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7bfbad0c6e214ab79646f5801c2a7c37'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'time_condition'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7c0b388bff974b2cad196a8311d85f8b'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'mode'
                            value: 'sync'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7c738d4bb0434bfaa82ee85ef9efbd19'
                        key: {
                            sys_ui_section: {
                                id: 'ce9b6db6adc44fbcb025ee6bb7cbc8b3'
                                key: {
                                    name: 'x_2362746_sentinel_mwindow'
                                    caption: 'Maintenance Window'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7c8256b9a6ea4f12b19db974cb3d4f63'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'first_alarm_time'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7c862847e17a48d2972e995d083da64f'
                        key: {
                            document_key: '535a8bc59cb74e299e9b39aeda9b9bb9'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7c9ac0bad9f94e9ab5cd3a2901ae9fc3'
                        key: {
                            sys_ui_section: {
                                id: '3ad45143a8694471b5c8190a9ee6e2c1'
                                key: {
                                    name: 'x_2362746_sentinel_ingest'
                                    caption: 'Ingest Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'suppressed'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '7cdb87351ff146a5916974e27c7f2f6f'
                        key: {
                            sys_ui_form: {
                                id: 'abf04b5eb600425eb73c13af8ad3e468'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '4489c839d2e0473bb7c4718f2ac40723'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Maintenance Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7cdede3a89c14ae0ac676b00a97ed742'
                        key: {
                            sys_security_acl: '3f9fbf25f7e646eebe02b4f1cccb63b9'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7ce55550fafb45b4a199d3fa0ff06d9d'
                        key: {
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'coordinated'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7cf75abc1fda450c80e1276b78389e79'
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7d47b8a0f13e4d859daa5e7cf5a36367'
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'address'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7deb765af79846cfadb155bf89e27390'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'time_condition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7f923fe4edbc4363b9f5ddc103cdd078'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '7faf555af89548a4ae43b0796006c03e'
                        key: {
                            logical_table_name: 'x_2362746_sentinel_device'
                            col_name_string: 'device_id'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8021572f8db94754af004e80b8dc34ea'
                        key: {
                            sys_ui_section: {
                                id: '3ad45143a8694471b5c8190a9ee6e2c1'
                                key: {
                                    name: 'x_2362746_sentinel_ingest'
                                    caption: 'Ingest Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'caller'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '80414476838c485a9492d7f8bafbf582'
                        key: {
                            document_key: 'ea5acd3e8535401aa6b9f6da60a8a0a8'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '809e67edb5cb4c9daba7cd38e0191bcc'
                        key: {
                            document_key: 'd887c69057b940a9aae578af1e4deb40'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '810c2248905545028a9e9b8f20ca27f3'
                        key: {
                            sys_ui_section: {
                                id: '4489c839d2e0473bb7c4718f2ac40723'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Maintenance Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assignment_group'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '8110a4b8c067490096f4450768b19efc'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            caption: 'Security Incident'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '81168054fd4042a89d21cdb18a64ff51'
                        key: {
                            sys_security_acl: '5f2d1358024c4ab585eeea8508d3f580'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8130bbd9d69d4b88ad4216546e279703'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'alarm_type'
                            value: 'motion'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '81e8ebfae2b443ed8afd263df6fe5159'
                        key: {
                            document_key: '372424f6040f4d66a6ae62d7f7376699'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '827e4af8192345f28b0b8bfdde750d5d'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'site'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '829cebfa7fc545e48e893ea18c528f09'
                        key: {
                            name: 'x_2362746_sentinel_dashboard.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '82a9be058a15406a884dc29eeaf03ef5'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '82c1ac6ae1044db4b45b7e1158a354bf'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '82d501b304aa4fa1b17771bbf95e5ce1'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'order'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '82f2bd54bc3b4187929c3a9aee2708e9'
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '83219e4fb4034051a00b2241b5c8cb01'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            element: 'reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '83e600b0f6924897a341918f69e271b2'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '83ee7370f8a749349f4907b9461bc65e'
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8401748a5f5c40cda2d14cbf5bd4b97b'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            element: 'device'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '84c76ee6de4a4719a3de59c235c69fb8'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'coordinated'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '85327c963a514cd8912ec5079d9780f8'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'first_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '86efd512df6c4d6ca90bdf98a024267c'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            element: 'site'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '870ad5f859ab4a3ab94cf92dc427c0f5'
                        key: {
                            document_key: 'd887c69057b940a9aae578af1e4deb40'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '878f3f20e1de4749bc7a609c1e62c9cd'
                        key: {
                            sys_ui_section: {
                                id: '8110a4b8c067490096f4450768b19efc'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Security Incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '88ab6279b6a642b78df4c59eb045f2cd'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'group_by'
                            value: 'site'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '89269ad62da14200803cd525e9435d0d'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '895a0405cfb345429a3371ec57dd66fb'
                        key: {
                            document_key: '7e66c632395444bbbd310a077a4d84b4'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8a1d5087bb8c43ac8f5d2941cf510269'
                        key: {
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8a24f4da2c2a4528942d1d4550625868'
                        key: {
                            sys_security_acl: 'b8955e31670f4cb09073e79e513a6495'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8ad063ddd25746a2bff09287cdd3f52a'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'alarm_type'
                            value: 'invalid_badge'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '8adc2d8e01e444998a58259568eb47e0'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            caption: 'Activity'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8b177fdcacfa48fabdc7915b9098fc2d'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'status'
                            value: 'online'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8b785c947f8b4442a43948d9659fdf64'
                        key: {
                            sys_ui_section: {
                                id: 'ce9b6db6adc44fbcb025ee6bb7cbc8b3'
                                key: {
                                    name: 'x_2362746_sentinel_mwindow'
                                    caption: 'Maintenance Window'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8b9a03502b3b4b779969d91787cdb3c7'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'order'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8ba0c6103eee4b35b9413e879ca0f04f'
                        key: {
                            document_key: '535a8bc59cb74e299e9b39aeda9b9bb9'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8c2d4e835686417091335f42bd449030'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'playbook'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8caf148b3d9f4c8c8e95f0ab1ec57921'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'priority'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8cf28fc89c634c9c9f0e24ff17c7cf64'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'security_incident'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8d5add6a97754e80be2b5d3e3c6aad14'
                        key: {
                            document_key: '7e55431851a54f35b0928a78d952f544'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8d9ec60e3e9944e5b26fcb997b6dee5b'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'second_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8d9fda03ec434b9b8cab24e469bcaea5'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8df6c274da374065997de172c293ddc2'
                        key: {
                            sys_ui_section: {
                                id: 'd604beda2a244cd693870517f3e993e9'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Device'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8ef59ae96ddf42aeb63263f34e57ac12'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8f5bfcdb7d544f608558fd00b6969b03'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'window_minutes'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8f788f12ba9046668692c444d3d6a3e9'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'mode'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8fb755a1712647edaeef484709170d5e'
                        key: {
                            sys_ui_section: {
                                id: '562f88a199de4568ae1ac8efc41bad19'
                                key: {
                                    name: 'x_2362746_sentinel_combo'
                                    caption: 'Coordinated Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'window_minutes'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8fc784d155c54413b3bf0d32868b97e0'
                        key: {
                            document_key: '5634e0f29bd348909b55ca91c338e1fc'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '90295c58c8eb45ad94392ff5f326d316'
                        key: {
                            document_key: '6c22e9077f104c2abe36297799766992'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '906ef59ba655426382d5aaeb93ae1c50'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'severity'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '91a39511e8bb4a8e9ff1b00ad6e3d70b'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'acknowledged_at'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '92505a8bb2d74eeebb2be605392126d4'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            element: 'start'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '926225ad107343a7b747bfb12698a7bf'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'first_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '929619733ef144e2a615ae9e9e24cdad'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'support_group'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '92ed564ac3c54c4b9391f4612935b76d'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'device'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9306273af6574dc9861e5e8a4ce9542d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'correlation_rule'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '942cbb466c2040bea6e0260a00a49f9f'
                        key: {
                            document_key: '7e55431851a54f35b0928a78d952f544'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '9447dfc042fc4ae6ad1fd4bf7ae3bfd6'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '94541772d6424d6aab7ba27f7df57930'
                        key: {
                            application_file: 'b0129ff4d03442bc9bcb7ca8c66bc783'
                            source_artifact: '829cebfa7fc545e48e893ea18c528f09'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '94a06119e1f94cef8624c69bf869d6cc'
                        key: {
                            sys_ui_section: {
                                id: '8110a4b8c067490096f4450768b19efc'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Security Incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '950c08bd742a4e62bbde4704d8d8f5bf'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'second_type'
                            value: 'device_offline'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '958c749ae6fe44878ef1119f67343ec2'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'security_level'
                            value: 'critical'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '96828869ab7d45d7a1bfb90059a7df8b'
                        key: {
                            sys_ui_section: {
                                id: '562f88a199de4568ae1ac8efc41bad19'
                                key: {
                                    name: 'x_2362746_sentinel_combo'
                                    caption: 'Coordinated Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'first_type'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '971ed20e4e6f493aa76033d14497920d'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'suppressed'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '97462ac0028a4eb9b5016a6ca4610b1a'
                        key: {
                            sys_ui_section: {
                                id: '9d8e4d4252fb46a4a5b391537cb02f09'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Health'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9762f1a7e7ef4b3b9616c432840ef8ab'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'created'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '97bb855eb1e4426383d28f63984c7abb'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '97bbb5cab7ee457ab72e59b0165032cd'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '97c6f5222f1e4020b5c79913891986f4'
                        key: {
                            sys_ui_form: {
                                id: 'f0a6ea684400464e81329b82f4057831'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'b41c2f9933894a149f3b0ae6f85d6cd0'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Raw Payload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '97dab6ae06514976acf670c3b67a7003'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '97fa806ce9894f2ea5eff35ff90a7479'
                        key: {
                            document_key: '0c70c4c2d7784e97a2e3da49c685ccf0'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '983a542008de4c8cbaa623f55f3de2ed'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'device'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9889783a58a24ede846a89a6f1ffadf6'
                        key: {
                            sys_ui_section: {
                                id: '8adc2d8e01e444998a58259568eb47e0'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Activity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '98fba13aa7c54b2f9ec6fc5c1258a171'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9957b60a9c0e4214bc13f117e501dce0'
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'correlation_key'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '996ad1612ff34f3994422edebd93154d'
                        key: {
                            document_key: 'd887c69057b940a9aae578af1e4deb40'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '99aa49b2abac422ea21c15f36e803e68'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            element: 'end'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9a03aed68b1247319abf0bfcf5a038eb'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'time_condition'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9a476ae03a5e4018be6336a4dcddb255'
                        key: {
                            sys_ui_section: {
                                id: '8110a4b8c067490096f4450768b19efc'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Security Incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9a60f27801cb4ab3b41cae2ccbe51952'
                        key: {
                            sys_ui_section: {
                                id: '3ad45143a8694471b5c8190a9ee6e2c1'
                                key: {
                                    name: 'x_2362746_sentinel_ingest'
                                    caption: 'Ingest Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rejected'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9ab5b9107719494c82374be889cca7dc'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'mode'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '9b461ad848fb403f9539568b77cdcaf8'
                        key: {
                            sys_ui_form: {
                                id: 'abf04b5eb600425eb73c13af8ad3e468'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '8adc2d8e01e444998a58259568eb47e0'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Activity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9b52e3c33b764502926cb0eb1d86612d'
                        key: {
                            document_key: '865e72005200470b9f5ded5d1c291892'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '9b941785602f48e4a63fe0514536788b'
                        key: {
                            application_file: 'ad0ff3d8a0eb432481fcd7f0c00289ae'
                            source_artifact: '829cebfa7fc545e48e893ea18c528f09'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9b96d34f9f6f4c6bbfaea23cf54dfb4d'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'note'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9be2bcbd4e714a2b845f30825f23bfaf'
                        key: {
                            sys_security_acl: '232ec43c91ed4f0baa3befd8b2b950d6'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9cddbbd2ec3840fe93c1d4aeead2cd78'
                        key: {
                            sys_security_acl: '3ea71d840f914f559fdc3ad6bbdd6553'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9d20811201ba4a79974a0e4b0d4042a2'
                        key: {
                            sys_ui_section: {
                                id: 'd302696a097e42739292303696df7ad5'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Notes'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9d5ca66c5693488d9967151b3c012795'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '9d8e4d4252fb46a4a5b391537cb02f09'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            caption: 'Health'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9db6712aaac4425fba238499ea1ba62b'
                        key: {
                            sys_security_acl: 'a8bfbd37822c464aa1088034c2fa2bca'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9e0167a8129d4aef926cc2685cac92d6'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            element: 'end'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9e3b52a3b6f24f3c87cfa24a22665fa5'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'city'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9e6140cd4be5481b847160ce3aa52747'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'alarm_type'
                            value: 'invalid_badge'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9e851b7afd4e4ca5bd187fc63ca19cab'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'second_type'
                            value: 'tamper'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9ee93c541a7a4afcb80a3ef5fc1b5e21'
                        key: {
                            sys_ui_section: {
                                id: '4489c839d2e0473bb7c4718f2ac40723'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Maintenance Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'site'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9f2259ccc67d4abe84d55043bd16d0d5'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'configuration_item'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9f271c1e4156409c8a2ccdf15b421612'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'caller'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9f466324afcd4e7c92ff9d31c013769a'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'acknowledged_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '9f76947eb8134693800653b6a2189f75'
                        key: {
                            sys_ui_form: {
                                id: '45ee15995cda4fc790eddc07f254997e'
                                key: {
                                    name: 'x_2362746_sentinel_combo'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '562f88a199de4568ae1ac8efc41bad19'
                                key: {
                                    name: 'x_2362746_sentinel_combo'
                                    caption: 'Coordinated Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a0186c5339ec486a9bc8a1b0dc172673'
                        key: {
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'correlation_key'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a032dd063e3443d38d6af3834ecc28f3'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            element: 'start'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a0813eef0bc34e58aeb04e2a114dfad2'
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a1309e72e85b45879d371454fa99eb32'
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a190b25cb1ed4065920b618e1b638aeb'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'state'
                            value: 'done'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a195e559baac4909b399eb1abc85c918'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            element: 'device'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a1b329721fa64011a23ca21a7eb7cabb'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'duration_ms'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a3b8037ce7e843aea05cbc4afc279b66'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'demo_silenced'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a42bc25fa0dc4e319504f76b0736b49a'
                        key: {
                            document_key: 'da30e25cc1004ebd8fa45e2bf6e41b15'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'a4d56a3072af4fa0ae899f95854497f9'
                        key: {
                            name: 'x_2362746_sentinel.integration'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a4d5d3f6748e40c5afa41e2c42fc0128'
                        key: {
                            sys_ui_section: {
                                id: 'ce9b6db6adc44fbcb025ee6bb7cbc8b3'
                                key: {
                                    name: 'x_2362746_sentinel_mwindow'
                                    caption: 'Maintenance Window'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'site'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a576410201b74680b50fd2d030b60db3'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'support_group'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a5f931216bb54ad8a6772f91a5714dfc'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'state'
                            value: 'closed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a617d367845d49a8ac91058cfd0a1e50'
                        key: {
                            document_key: 'da30e25cc1004ebd8fa45e2bf6e41b15'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a6efa30d6ba742169ff58b759ecd4bca'
                        key: {
                            sys_security_acl: '05a0b7eec2004ad18cbfd63b7fc18c2e'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a7121a52e83a441b9fbb4c731020c9fa'
                        key: {
                            sys_ui_section: {
                                id: 'd604beda2a244cd693870517f3e993e9'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Device'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a7dc4b40a9cc443ebec11eda9d8164c2'
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'site'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a81dc957e1354176ad144411bd8f1e97'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'alarm_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a8a20112e8e0494faf65b75d42e492b9'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'security_level'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a970c3da74e94d2e974e97208aeb4f9f'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'group_by'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a9c3eba81f924da6be9759d90ccf0d3c'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'order'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a9ff49c03fb04515a82d51897b5601cf'
                        key: {
                            document_key: 'd887c69057b940a9aae578af1e4deb40'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aa40ab710b424f47ae5f005e77d8e4a9'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'utc_offset'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'aad9941391bf46e8b2ccad2787abed4f'
                        key: {
                            sys_security_acl: '0a18b4cda0744e2aa8387c57f1408fbc'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'aaf83c402bc84d7eacefdd17a4035096'
                        key: {
                            sys_ui_section: {
                                id: 'd604beda2a244cd693870517f3e993e9'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Device'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'abf04b5eb600425eb73c13af8ad3e468'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'abfcb1d425214387a88dd7a9d74179c6'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'alarm_type'
                            value: 'coordinated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'ac75d9a3496040599c7874d8e3f35d67'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ac9b5cdf9135446ea473ad6a7d0a4179'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            element: 'reason'
                            value: 'offline'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'ad0ff3d8a0eb432481fcd7f0c00289ae'
                        key: {
                            name: 'x_2362746_sentinel/main.js.map'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ae4f686dc9684d599bf9798792dda9df'
                        key: {
                            document_key: '535a8bc59cb74e299e9b39aeda9b9bb9'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'aea14e6020704071bfc15600b109665d'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'aed4fa4b047c49738d1ad3b9e9d85e21'
                        key: {
                            sys_ui_section: {
                                id: 'ce9b6db6adc44fbcb025ee6bb7cbc8b3'
                                key: {
                                    name: 'x_2362746_sentinel_mwindow'
                                    caption: 'Maintenance Window'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'start'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'aee0c4befbe44168869812e5b339d285'
                        key: {
                            test_suite: 'ba9f77b3c4414bb68228e39adcb6243e'
                            test: '6c6ef73d01674bca9109af2bb8149833'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aef22c8a15764e1aaae9a2b6c92a2582'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            element: 'offline_since'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'af6be03ce5354f1f9debf13a7366b19b'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'af873b6a126b4a2397dea0c8862ea400'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'heartbeat_interval'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'af9c8a8bf7f74276a18dcd44f89fb0f9'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'suppression_reason'
                            value: 'below_threshold'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'af9cd68d81404bdba8062f012580cc81'
                        key: {
                            document_key: '8bf08e5a3faa4bd5a5e282dfd54338b6'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'b0129ff4d03442bc9bcb7ca8c66bc783'
                        key: {
                            endpoint: 'x_2362746_sentinel_dashboard.do'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b036856dc9e24533ab7aff7690cceeea'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'steps_done'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b039cf8b004f4525a4c337335b854812'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'escalate_priority'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b10aafb1fe1d4d528512a2e7b8061ea5'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b20df6dcf35a4edc9eeefa693a1fc681'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'escalate_at'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'b20ea13e0f124d849b04993cee7628a8'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b246c902679d4889aff212fb2dbad3d8'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'time_condition'
                            value: 'after_hours'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b25fe5a9216e4044b986532862f46b9d'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'window_minutes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b2b000ea528e4e79998fb3803b1df772'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'b32369c07582462bb1693ac7343db8a3'
                        key: {
                            sys_ui_action: '8a5fef98654744bd9ef9dec8f3cda760'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'b41c2f9933894a149f3b0ae6f85d6cd0'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            caption: 'Raw Payload'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b45185abb0524fac8f84d90dcb3d9772'
                        key: {
                            document_key: 'd887c69057b940a9aae578af1e4deb40'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b45431f4e7454874943484731bac7561'
                        key: {
                            sys_ui_section: {
                                id: '4489c839d2e0473bb7c4718f2ac40723'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Maintenance Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b46264993d8041dbbabc902bfb740dc6'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'state'
                            value: 'skipped'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b466f632abd34e3a9bb4ff3f941c4aa4'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'status'
                            value: 'degraded'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b51cf07fcb964ebda095e7f5f7bf4a70'
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'security_level'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b5207cb04613447e81b64bb8c639db69'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b56389ac75014ba5a71b0295bb5c02b3'
                        key: {
                            document_key: 'af87573592a5432faa760ac2278885a2'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b5bb5b7519714094b8a16674ed5de27b'
                        key: {
                            sys_ui_section: {
                                id: '3a56d011ab9c4d70974e2df297d81a93'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Response'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'acknowledged_at'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b5f96b276e584e78ab319e01556b2795'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b629a80e3ee54105a283bcb2fc482f18'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b6e5716e4fd041c18abf1d0297c6c9d2'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b74dfc7e24e041ed9d4edae48bebef48'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'state'
                            value: 'duplicate'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b7cf0ba4401a42e7805b90b1b85255d6'
                        key: {
                            document_key: '7e66c632395444bbbd310a077a4d84b4'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b94f4bdd84264eac87da9451e87e3ac7'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'device'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b95098e4fe334f709485050ca96900b6'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'b9aa6e7219f3481496a34dfbf4d89451'
                        key: {
                            sys_ui_form: {
                                id: '3dbac7bba78149b6ace1e1e94fb9fe54'
                                key: {
                                    name: 'x_2362746_sentinel_ingest'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '3ad45143a8694471b5c8190a9ee6e2c1'
                                key: {
                                    name: 'x_2362746_sentinel_ingest'
                                    caption: 'Ingest Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b9c17fd7b2374948954718da966ffc6e'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            element: 'site'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b9c2bcddde74400ab9105b54a11c1565'
                        key: {
                            sys_ui_section: {
                                id: '562f88a199de4568ae1ac8efc41bad19'
                                key: {
                                    name: 'x_2362746_sentinel_combo'
                                    caption: 'Coordinated Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b9dd84dbabec4b18b52c8d2512b92d29'
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'risk_score'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'ba3afde5524d4616909825c481de8dfc'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ba3dbccb939e41c6be61513fec8d1417'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'ip_address'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ba4ed669712044abb54023cec5f06018'
                        key: {
                            sys_ui_section: {
                                id: '3a56d011ab9c4d70974e2df297d81a93'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Response'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ba7a8328be1a4c62b6540d50b0bd7b9b'
                        key: {
                            sys_security_acl: '32de4d6e738c489ebf0a1035036ceb87'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ba9d245f690345a299a5ee1114a649c1'
                        key: {
                            document_key: '0c70c4c2d7784e97a2e3da49c685ccf0'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'baa9e5993fa044adbf037eb59c34d2ad'
                        key: {
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority_reason'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'baf6361d4b2446c9ad1eb84f228ef998'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'window_minutes'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bb0bc1e03a814b58a2a2c8942475f8ac'
                        key: {
                            document_key: '7e55431851a54f35b0928a78d952f544'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bb361bf578bb41a5a96944d9dcfc5cbd'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bb56e72cde6347ad94310bce30c62ae0'
                        key: {
                            sys_ui_section: {
                                id: 'd604beda2a244cd693870517f3e993e9'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Device'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bb96b40b4f844c9292f6c3c5ab5467ab'
                        key: {
                            sys_ui_section: {
                                id: '4489c839d2e0473bb7c4718f2ac40723'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Maintenance Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bc35e5626e6b441d8ae62a71ee27f75f'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'state'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bc52bd332dc840c1930e7511dbc1c8f5'
                        key: {
                            document_key: '5634e0f29bd348909b55ca91c338e1fc'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'bcbdeb111c3c41eba7604869086183e4'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bce621678d5e44f9ae1aa583b8f24538'
                        key: {
                            sys_ui_section: {
                                id: 'ce9b6db6adc44fbcb025ee6bb7cbc8b3'
                                key: {
                                    name: 'x_2362746_sentinel_mwindow'
                                    caption: 'Maintenance Window'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bcefc6421feb4fb2bc5967b959dff0b8'
                        key: {
                            sys_ui_section: {
                                id: '562f88a199de4568ae1ac8efc41bad19'
                                key: {
                                    name: 'x_2362746_sentinel_combo'
                                    caption: 'Coordinated Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bd8cc0b59e27445faf83e77551d52165'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bdecbe4fccad4bd195f55d0acd5eebba'
                        key: {
                            document_key: '10a4916a11ca4c02858a2539c7933563'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c033109f32aa4341a40bffa6f375786d'
                        key: {
                            sys_ui_section: {
                                id: '4489c839d2e0473bb7c4718f2ac40723'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Maintenance Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c040416025aa4a1ba9905cc75130ebd7'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'status'
                            value: 'maintenance'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c08dc7b0fa6e4c9bb673bf7fbbb1f2a4'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'caller'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c0abefc0c4ce498e9bb3492b43d0d39f'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'correlation_key'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'c0b10cd639dd4206b43de4f281313ddb'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'source_system'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c14290cef92344e6ab70b3c0a5bd311a'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'site'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c15097cf048d4e9eaf8e88dc49bdfac0'
                        key: {
                            sys_security_acl: '45103171448848198a4b9fa3caf41357'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'c159ffa25e10438b91103a4f28185b2d'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            element: 'reason'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c1785e39915248bc912d1eef4c3326b4'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'steps'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c18e8eb8b0bb490aabaa2462bbe5333f'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'configuration_item'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c25220908a3140da8e6557840895fb6c'
                        key: {
                            sys_ui_section: {
                                id: 'd604beda2a244cd693870517f3e993e9'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Device'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'configuration_item'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c27a394b9da54ebf9f04d0c864a0c65c'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c30822a4a9404e45b18c35a59d2ba679'
                        key: {
                            sys_ui_section: {
                                id: '562f88a199de4568ae1ac8efc41bad19'
                                key: {
                                    name: 'x_2362746_sentinel_combo'
                                    caption: 'Coordinated Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c3184955345448808fd94dcd7c50f005'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'status_code'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c4f83d8f866041618b13ba456905d22b'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'last_alarm_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c503609cab6d42679ca28730cf0005f9'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'first_type'
                            value: 'door_held'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c5dba43c8ecf4f37b3246e75289999f0'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'risk_score'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c66093e5a55b4534831594a740cd037c'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'alarm_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c66961ed7fe3449bb321e5dc07a9da3f'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'source_system'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c6751a85e7c64771aa082202973e373f'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'raw_payload'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c68fde85bda446858edf772e4cea2538'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c6be7db519af4e4db2154ec7d1aab3cd'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'heartbeat_interval'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c7a7225036c54293af37a487be09cc5d'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'order'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c7ce1c2af68e448885a20ee4b98c52c3'
                        key: {
                            sys_security_acl: '72b39a91d8f34f9c8061868cbf2cdcee'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c925227d87b9492a8a77a3cb1c252bf9'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'severity'
                            value: '4'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c94ad90b2c2d4ddf8e67ae2bfbeb1b9f'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c9c3a3fb4b4e4c749b4483217eeaae39'
                        key: {
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'last_alarm_time'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ca2860f3bdcf404bb955e4d714561c12'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'alarm_type'
                            value: 'tamper'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cad8341a97dd4ec7b3c2b42420833193'
                        key: {
                            sys_security_acl: '151d6d8a03f3422f917878c2e859fb10'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cb55cd1660c84f2595b961febb995c2e'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'incident_priority'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cb98898f841e45d48c9ab64ae72abb88'
                        key: {
                            sys_ui_section: {
                                id: '3a56d011ab9c4d70974e2df297d81a93'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Response'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'steps_done'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cb98f21ed9be428d93143b8ee0ce4ec2'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'demo_silenced'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cbca5becba2a4e4196e0fded13c3643f'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'rejected'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            caption: 'Correlation'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cc3518b1b8054e878d7f43e668da35f7'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'incident_priority'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cc3a6b500a6940208514c85ee632c38c'
                        key: {
                            document_key: 'da30e25cc1004ebd8fa45e2bf6e41b15'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cc824c9f87154e98b4ec2e57da0500ff'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'severity'
                            value: '3'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cd37b9f27dbf4203a895790c779918fd'
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'alarm_type'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cd588daef6b24b0a9e162341c083f6c8'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'device'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cddbee0149264c6fb2d4275d5ad9e5d1'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cdf7f918ed9943669a925f13965a6755'
                        key: {
                            sys_ui_section: {
                                id: 'ce9b6db6adc44fbcb025ee6bb7cbc8b3'
                                key: {
                                    name: 'x_2362746_sentinel_mwindow'
                                    caption: 'Maintenance Window'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reason'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ce21a32d07574ac0b681914e3f7b5ef8'
                        key: {
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'alarm_count'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ce2a0d321c24401cb851ddcc6d834cdb'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'escalate_priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'ce9b6db6adc44fbcb025ee6bb7cbc8b3'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            caption: 'Maintenance Window'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cecb6b9257e843b3b9fdac3efa3b1324'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'first_type'
                            value: 'door_forced'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'cf6157c26f564f578854ff6ae201d805'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'suppression_reason'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'cf86c430d11d4d4590b7f91a9f783cc1'
                        key: {
                            sys_ui_form: {
                                id: '89269ad62da14200803cd525e9435d0d'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'f6fed9e8f8864270b022cf1bc91a31c0'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Notes'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cf9e2e1f9f194149b80c78706d8b34f8'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cffac6d11e4a4f7aa0ec76f5b1e91c4d'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'group_by'
                            value: 'device'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd036c5d2bf4945ec86f58433e13d3a2f'
                        key: {
                            sys_security_acl: '733ff86872354fa1957d2df86ae04a8e'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd0c91ec3545043598f6c9cd1fd9f6a29'
                        key: {
                            document_key: 'da30e25cc1004ebd8fa45e2bf6e41b15'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'd16f12d4daaf45c7a4a4d084fab5885f'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'alarm_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd177a3861e504b2f90f35e849242e0fc'
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'device'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'd18bdbee5e2747ab94db995f36256a41'
                        key: {
                            test_suite: 'ba9f77b3c4414bb68228e39adcb6243e'
                            test: '5153b316fbf445adb0463843bbce7802'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd1eb0943c4e748e7a16bdf36063161ea'
                        key: {
                            document_key: '8bf08e5a3faa4bd5a5e282dfd54338b6'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd22b6a67b8fe44e1a0a9de29f76f3524'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'combo_rule'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'd24cbe8727304ed5bf9f81a669f7737e'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd2fd19f67cd54709b44cba0933e76c8a'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'd302696a097e42739292303696df7ad5'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            caption: 'Notes'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd41aa1d26a734b3a88b5a4911b662e86'
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'severity'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd430580e973c4eccaba0ff2346b1ac50'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'alarm_type'
                            value: 'door_forced'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd543b06cbff94c63ada4d2813fd587ef'
                        key: {
                            document_key: '372424f6040f4d66a6ae62d7f7376699'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'd604beda2a244cd693870517f3e993e9'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            caption: 'Device'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd615648000e94c71b183f098f563bea1'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd66cfab38d784f3c8e668f797e973a40'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'step'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd6f00d72ce5542e18a4a9496f950f75b'
                        key: {
                            document_key: '7e66c632395444bbbd310a077a4d84b4'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd742f256ec784bde923b7e86e00c1350'
                        key: {
                            sys_ui_section: {
                                id: '4489c839d2e0473bb7c4718f2ac40723'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Maintenance Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reason'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd748b82404ec49eb8b09c7cb05c4d21d'
                        key: {
                            document_key: '6c22e9077f104c2abe36297799766992'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd7e5c8bf337e4e73b3899d560a16a159'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'alarm_type'
                            value: 'coordinated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd81c96423e69431ea8cfe9ee4c6df1ef'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd86d35bba839473fa30becc98df5f110'
                        key: {
                            document_key: '8bf08e5a3faa4bd5a5e282dfd54338b6'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd8798b17530f48a09d78f8b6e7c72356'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd8cea12871a844e5ad7de047ec3dc230'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'note'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd9483ad99d3344ce806c01aa501eff11'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'duplicate'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd9961d2f6b024fa9ba0828c90ddc855d'
                        key: {
                            sys_ui_section: {
                                id: '4489c839d2e0473bb7c4718f2ac40723'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Maintenance Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'offline_since'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd9b1b8f4f9754dba84e5184890431cd8'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'last_heartbeat'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd9e16baf0f484542be07a7358d667098'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'mode'
                            value: 'async'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'da900fda72d94ebcaafc94d0049fb534'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'incidents_created'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dada3f1444ca484f9766083037eacb47'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'device_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'db6c26ace9f243be9d5aace88445dc0d'
                        key: {
                            sys_ui_section: {
                                id: '562f88a199de4568ae1ac8efc41bad19'
                                key: {
                                    name: 'x_2362746_sentinel_combo'
                                    caption: 'Coordinated Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dc85c4206cf5490db803fc755aa28e2d'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'device_id'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dd0496871a9b4a3898ba89ebdccf7c89'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'playbook'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dd28a642e33742388a27b3a046954ef0'
                        key: {
                            sys_ui_section: {
                                id: '8110a4b8c067490096f4450768b19efc'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Security Incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dded44b9cf7c40f8a3076d6a71410cca'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'duration_ms'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'de5e13f42ec249ff86518e2ee93d2164'
                        key: {
                            sys_ui_section: {
                                id: 'd604beda2a244cd693870517f3e993e9'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Device'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'device_id'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ded339758e07456485d43210f35b780c'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'state'
                            value: 'suppressed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dedebaef78a14bdf96bbba2718a67434'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'steps_done'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'dee4e6cce129430ca84ec49b1760e4f0'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'alarm_type'
                            value: 'tamper'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'df0623e8d5444ab99aa66246b0975a34'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'first_type'
                            value: 'tamper'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'df2e49120d6042ec84982ac611b72835'
                        key: {
                            test_suite: 'ba9f77b3c4414bb68228e39adcb6243e'
                            test: 'fd6bba29f57f44978443d1510bd1ccb3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'df47ef1d13db492a99942d8645e9e695'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'site'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'dfbc849bc5fd4182add4bb7d80ca44bd'
                        key: {
                            name: 'x_2362746_sentinel_device'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dff55afac8474484bcbf7e7f11e5073b'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'completed_at'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e0981c757dbd431fa551cc790050537c'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'address'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e0a4ed43455b451bbd76e413a614a500'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'utc_offset'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e14089c8e7334877a53bf19cb8b5c88a'
                        key: {
                            sys_ui_section: {
                                id: 'd604beda2a244cd693870517f3e993e9'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Device'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'ip_address'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e194a12c031d438a98c3827639287037'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'site'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e1cdaaa774a64e00860d7231e2e6a193'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'escalate_priority'
                            value: '2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e1ce89194f9d4f63b260014ce553de4c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e26ad516a08c4b89b32dde3e9c0c231d'
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e26b45d0a6684143bcac06a7f8e0b18d'
                        key: {
                            sys_ui_section: {
                                id: '3ad45143a8694471b5c8190a9ee6e2c1'
                                key: {
                                    name: 'x_2362746_sentinel_ingest'
                                    caption: 'Ingest Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'duplicate'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e33d47cb8e094732a23238f90a094bff'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'correlation_key'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e3a3b4e638bf434d953d3fbce2ac52a1'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'alarm_type'
                            value: 'device_offline'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e3e304bf242649e3b6f37f8a25893d1f'
                        key: {
                            sys_security_acl: '5cf3f5a0feac41ba80661774bb0eaefc'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e40ef50a5d6848f0b76223852c05ec2e'
                        key: {
                            sys_ui_section: {
                                id: '4489c839d2e0473bb7c4718f2ac40723'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Maintenance Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'device'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e44ebe658c29468abea26069017ae215'
                        key: {
                            document_key: 'ca582317033e4433a18133396b7eb758'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e487c6fea72b46d6b2995bb5a7616382'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'source_system'
                            value: 'video'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e4ccc1458b374ba5831f2e0faef5f97a'
                        key: {
                            sys_ui_section: {
                                id: '3ad45143a8694471b5c8190a9ee6e2c1'
                                key: {
                                    name: 'x_2362746_sentinel_ingest'
                                    caption: 'Ingest Log'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'mode'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e4f2225f2d944cd48e431bf64756dc15'
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e5601316ddd243e38d8b365cb9294edd'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            element: 'reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e598dcb0d6f9406ea9d6da02622715d7'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'escalate_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e5a87c6fb89046f081c2e712f8ad5af2'
                        key: {
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'threshold'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e5b2fee0c40a451a8d4926fcf5cb4b31'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'status_code'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e5e305e74fb84947b559119a39bd73e2'
                        key: {
                            sys_ui_section: {
                                id: '4489c839d2e0473bb7c4718f2ac40723'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Maintenance Task'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e610c3da62d24679b09a44d46c29b552'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'alarm_type'
                            value: 'door_held'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e61f8c4cda9e4b0e85109a49ab7b7ccb'
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'external_event_id'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e6413f6042ad404091e8897932453205'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'security_level'
                            value: 'medium'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e684361c58b349c78645aa8739009af3'
                        key: {
                            sys_security_acl: '2c7c70124ea14b29908e8bd310b7f4e1'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e6d83f0e562549babdf23778a097aa5e'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'correlation_rule'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e6eef79629b54c9c94eea7ea9602650a'
                        key: {
                            name: 'x_2362746_sentinel_rstep'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e73f5c7ae4dc4e95a3499286a500e131'
                        key: {
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'combo_rule'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e79eac4fc6bf41b5886d18560be8898f'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e7d9d622c31d435dbef7fc9213b656cf'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'device_type'
                            value: 'door_contact'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'e7e40aa0303042049f0415373b08f7d3'
                        key: {
                            test_suite: 'ba9f77b3c4414bb68228e39adcb6243e'
                            test: 'b68439d344e8470a99e74a7ac7ce75c9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e861331d45ef414cb21af3a85d8074f6'
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'city'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'e869bc2576a74e91bde11050c076bb76'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e90d89eeffaf4385b821812ef00f539a'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'device_type'
                            value: 'card_reader'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e917820822bb4590a91e7b5b843c9efd'
                        key: {
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'ead82587690f400a9b25b8a7e37373fc'
                        key: {
                            application_file: '4144ad68fa024f41a7dc2927c06f9d5f'
                            source_artifact: '829cebfa7fc545e48e893ea18c528f09'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'eae1b91efdf24d1586fd4b28294f554b'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'group_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'eb0f02e52fdb467ab14e80c0b2b7628d'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'alarm_type'
                            value: 'device_offline'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'eb52cb23f4f04f95a0c7e47519f8ceaa'
                        key: {
                            sys_security_acl: '2f3c76b68f2c4e00b5dd7f015feb5d6a'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ebceb4c3462346eaac97a7efd7e9617d'
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ec8681b5b07b480bb202e19f70809ab1'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '0aa220d7aa2e4d21865944be20eeb9ed'
                                key: {
                                    name: 'x_2362746_sentinel_site'
                                    caption: 'Site'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'address'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ecb70b88685a46f781f67c0be9cb78d1'
                        key: {
                            document_key: '865e72005200470b9f5ded5d1c291892'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'eccc9c1023e047d0abbfe08fbd7313ba'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'second_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eccf94a10835497fac9ad4e9550806e0'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '0e7b23e0c9a549e383113655f486a7c5'
                                key: {
                                    name: 'x_2362746_sentinel_alarm'
                                    caption: 'Alarm Event'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'site'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ecd3330e644d4e428168d81cccfbf845'
                        key: {
                            sys_ui_section: {
                                id: '5582de8f72a04d0cba7952c9d62a11fe'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Activity'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ecf25eeac6a049b5a8a33fa000091c87'
                        key: {
                            document_key: 'cd7e72fa262f4ecf83c597f7ff29979b'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'ed3e3a47773046559ef61006d2297222'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'edbbe7b04d9446c481a9390c1c0ad28f'
                        key: {
                            sys_ui_section: {
                                id: 'ce9b6db6adc44fbcb025ee6bb7cbc8b3'
                                key: {
                                    name: 'x_2362746_sentinel_mwindow'
                                    caption: 'Maintenance Window'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'edca2f0c6a1c4b9184cf75a38f1b6d57'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'state'
                            value: 'correlated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'ee0528f40cda448f8b5bcc5ada3d412b'
                        key: {
                            logical_table_name: 'x_2362746_sentinel_alarm'
                            col_name_string: 'correlation_key'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ee3fac72b6a8457eb75d85c6539c7de4'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'time_condition'
                            value: 'business_hours'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ee9fd220d7c54088af4bb720f6550d2a'
                        key: {
                            document_key: '10a4916a11ca4c02858a2539c7933563'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'eee0b3f1462843f2ab407eaa47ad80a6'
                        key: {
                            sys_ui_form: {
                                id: 'abf04b5eb600425eb73c13af8ad3e468'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'd302696a097e42739292303696df7ad5'
                                key: {
                                    name: 'x_2362746_sentinel_maint'
                                    caption: 'Notes'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ef3b96ddc7154c74bd609627884aece2'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'alarm_type'
                            value: 'device_offline'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ef4f2875b7d84562b4ede72894345b77'
                        key: {
                            name: 'x_2362746_sentinel_site'
                            element: 'code'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f023b415431349aabfca5bb015713976'
                        key: {
                            document_key: '10a4916a11ca4c02858a2539c7933563'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f0270119e4f04ee290e2ed70f9076620'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'cbe5b57ad5dc4368bfc34cbca2b50bf1'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Correlation'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'correlation_key'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f05edfaa73da44d99db840505c58ef60'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'endpoint'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'f0a6ea684400464e81329b82f4057831'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'f1707a0fb4fd46a18f22428d188f5f03'
                        key: {
                            name: 'x_2362746_sentinel_site'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f17d307ceaaa40c1934f347aa061a2b9'
                        key: {
                            sys_ui_section: {
                                id: '9d8e4d4252fb46a4a5b391537cb02f09'
                                key: {
                                    name: 'x_2362746_sentinel_device'
                                    caption: 'Health'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f195d0b58eb6473e9c3880bd6e05be0a'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'first_alarm_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f1a14064109e41b092df331e22f4fa79'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'correlation_key'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f2517a0220c9443fb59395ed2f29b948'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            element: 'reason'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f26da307c4cc4ea883153d573b204ed4'
                        key: {
                            sys_security_acl: '25826c1543c64fc2af0bcaac97d56281'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f29c5c065126470fb12831ece9e5d120'
                        key: {
                            document_key: '7e55431851a54f35b0928a78d952f544'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f3804cd7775f48018bd2ac21dd42d23d'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'source_system'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f3ac5211fa474382950af2c7bce7e5f2'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'steps_total'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f40da4c76414411bb16da9a127e4faac'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'alarm_type'
                            value: 'door_forced'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f4bd38cb6f934e3d83673907ade86a71'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'priority_reason'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f4e2c3b166d643639479b8ec6eb729af'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'incidents_created'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f57b96dbc4c74b39a62d5b26983ec78a'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'created'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f59392af672d4c44a684a91290451b34'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'alarm_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f63100ed27b1405d8c2b54d9c4eaa3ed'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'correlation_rule'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f6f7348191f74285baad769b1fc94455'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'window_minutes'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'f6fed9e8f8864270b022cf1bc91a31c0'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            caption: 'Notes'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f78a224428c54fd8abaeb5be588f8ea1'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'suppression_reason'
                            value: 'outside_schedule'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f7ce3299b8c94a819f7fbc25113f2c83'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'location'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f7f723d01d36471b9a35a9fcac46235c'
                        key: {
                            document_key: '7e66c632395444bbbd310a077a4d84b4'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f83b6671bc5a4cbe9d8ddcbdb246bc08'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            element: 'device'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f8495e79106945de85e59ad1eb3ca68e'
                        key: {
                            name: 'x_2362746_sentinel_combo'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f862b5b7fc8e4a64b65c0cb83bf20506'
                        key: {
                            name: 'x_2362746_sentinel_maint'
                            element: 'reason'
                            value: 'tamper'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f96fa3ad690745eb970782362876156c'
                        key: {
                            name: 'x_2362746_sentinel_alarm'
                            element: 'site'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'fa4c82aad91a496aa49dbc280b95cf25'
                        key: {
                            sys_ui_form: {
                                id: '3491b0bbb50c4cbca365ee6a3e00f414'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '22467829a1e14ae8b6467469059e3bc8'
                                key: {
                                    name: 'x_2362746_sentinel_rule'
                                    caption: 'Correlation Rule'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'faaed80a45c84fdf93ca01074fa7a75a'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'endpoint'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fbaab9e03f924555a624cdf099d56056'
                        key: {
                            sys_security_acl: '9bcd1e66fe804e7f9f5fac097ddf0ae5'
                            sys_user_role: {
                                id: '2c7572a4578b4727818a44a62911703b'
                                key: {
                                    name: 'x_2362746_sentinel.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fbb3f09293f94b0eac97e4c4d5861369'
                        key: {
                            name: 'x_2362746_sentinel_mwindow'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fbbccda9e4bf46278dbe07904ba150ee'
                        key: {
                            sys_security_acl: '7bbd62a051be4bffa2e8964cb5def750'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'fbc405386fd5499a984d9d491b792dec'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'mode'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fc667b5c06ee4c16815b59dcb112e8b4'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'received'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'fcc7d4894c4f47ab966939c18b416886'
                        key: {
                            test_suite: 'ba9f77b3c4414bb68228e39adcb6243e'
                            test: '4e90ed348ce64f91a28e78858944d14f'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fd253786dd4e446e86b8119a235c724c'
                        key: {
                            name: 'x_2362746_sentinel_playbook'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fd47f2e85d894496ae965fed5c7084d1'
                        key: {
                            sys_security_acl: '2e23caf7a59b4397b726bd370332e8c0'
                            sys_user_role: {
                                id: '09fee6f946b54d16b7fe451aa981a6eb'
                                key: {
                                    name: 'x_2362746_sentinel.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fd8b13b1f7694f0fa26925c6cf4e3c96'
                        key: {
                            name: 'x_2362746_sentinel_ingest'
                            element: 'received'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fda03a7da843444abba4618f77123d47'
                        key: {
                            document_key: '1544ed760e364a7b8ebc2c5c9443258e'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fee7250aad1c40a4b6fbb9750d686f15'
                        key: {
                            name: 'x_2362746_sentinel_rule'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fee7667636f14b1680df1441bfade2b5'
                        key: {
                            sys_ui_section: {
                                id: '8110a4b8c067490096f4450768b19efc'
                                key: {
                                    name: 'x_2362746_sentinel_incident'
                                    caption: 'Security Incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fef7b411f3184a9481b56f8295110546'
                        key: {
                            name: 'x_2362746_sentinel_device'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ffd540c27ada43d79869c46ef4ece029'
                        key: {
                            name: 'x_2362746_sentinel_incident'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
