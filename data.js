/* =====================================================================
   data.js  —  আপনার পোর্টফোলিওর সব তালিকা এই একটি ফাইলে।
   নতুন কিছু যোগ করতে: নিচের তালিকায় একটি { ... }, ব্লক কপি করে বসান।
   নিয়ম (খুব জরুরি):
     • প্রতিটি ব্লকের শেষে কমা ( , ) থাকবে।
     • লেখা সবসময় "ডাবল কোটেশন" এর ভেতরে থাকবে।
     • লেখার ভেতরে ডাবল কোটেশন দিতে হলে  \"  লিখুন।
     • যে ক্রমে বসাবেন, পেজে সেই ক্রমেই দেখাবে।
   ===================================================================== */

window.SITE_DATA = {

  /* ---------- ১. CAREER EPISODES (হোম পেজ) ----------
     নতুন episode: ছবি আপলোড করুন images/ ফোল্ডারে, PDF আপলোড করুন assets/ ফোল্ডারে,
     তারপর নিচের একটি ব্লক কপি করে নাম ও লেখা বদলান।
     "Career Episode 4:" — এই ক্রম নম্বর নিজে থেকেই বসে যায়, লিখতে হবে না।
     caption = ছবির নিচের নাম।                                                    */
  episodes: [
    {
      title:   "Restoring plant control systems after the 40 kVA UPS output failure",
      summary: "During emergency maintenance of the 1600 kVA UPS bypass distribution board at Petromax Refinery Ltd, an inadvertent trip of the 40 kVA UPS output breaker cut power to the PLCs, DCS servers and engineering workstations. As Team Leader of the E&I department, I diagnosed the root cause and restored the plant in a prioritised sequence: server recovery, re-enabling of SIS PLC I/O channels, and normalisation of locked control elements. This brought the DCS back under operator control, and the plant was restarted safely in phases. I also proposed a lockable breaker cover and clear labelling to prevent a recurrence.",
      pdf:     "assets/career-episode-1.pdf",
      images: [
        { src: "images/ce1-1.jpg", caption: "ELCO Board's Relays After Activation" },
        { src: "images/ce1-2.jpg", caption: "SCS Status Management I/O Channel Status" },
        { src: "images/ce1-3.jpg", caption: "SCS Security Level Changing" },
      ]
    },
    {
      title:   "Design and construction of a digital RLC meter",
      summary: "As my undergraduate capstone project at Premier University Chattogram, I led the design and construction of a portable, Arduino-based digital RLC meter with a project partner under faculty supervision. Resistance was measured by the voltage-divider principle, inductance by the resonant frequency of an LC circuit, and capacitance by the capacitor charging time constant. I developed the embedded firmware, built and tested the prototype, and benchmarked it against commercial LCR meters. Resistance error was 0%, average capacitance error 0.067% and average inductance error -5.05%. The project was approved by the defence committee and earned the highest grade in the course.",
      pdf:     "assets/career-episode-2.pdf",
      images: [
        { src: "images/ce2-1.jpg", caption: "Circuit Prototype of RLC Meter" },
        { src: "images/ce2-2.jpg", caption: "Device Block Diagram" },
        { src: "images/ce2-3.jpg", caption: "Control Flow Chart" },
      ]
    },
    {
      title:   "Troubleshooting and Restoring the Refrigeration Dryer in the Instrument Air System",
      summary: "Refrigeration Dryer No. 01 of the instrument air system developed a fault: its compressor and condenser fan ran continuously and the condensate drain solenoid valve did not cycle. This threatened the minimum 6.5 bar air supply to the plant's pneumatic control instruments. As Team Leader of the E&I department, I led a staged diagnosis covering sensor verification, refrigerant circuit cleaning and leak repair, and load-sharing temperature monitoring. This identified an internal compressor fault and a failed control board. Until a new control card was available, I designed a temporary relay-and-timer circuit to operate the drain solenoid, returning the dryer to service. The standby dryer maintained plant operation throughout, and the entire process was documented.",
      pdf:     "assets/career-episode-3.pdf",
      images: [
        { src: "images/ce3-1.jpg", caption: "Exploded Drawing of Refrigeration Dryer (DS 180)" },
        { src: "images/ce3-2.jpg", caption: "Isometric drawing of instrument air supply system" },
        { src: "images/ce3-3.jpg", caption: "Control circuit diagram for solenoid valve on/off" },
      ]
    },
         {
      title:   "Design and configuration of a secure multi-site enterprise network",
      summary: "During the Complete Network Engineering Career Track (Cisco + MikroTik) at Ostad, I designed, configured and verified a multi-site enterprise network in Cisco Packet Tracer, built in stages across thirteen lab assignments. The network had a head office with six VLAN-based security zones, two branches (Chattogram and Khulna) and a simulated internet zone. I configured switching and EtherChannel redundancy, inter-VLAN routing, static and OSPF routing, HSRP and floating-static failover, DHCP, DNS and NAT services, and ACL-based access control. I also set up FTP, NTP and syslog management, port security, a GRE tunnel and centralized RADIUS authentication, testing each stage, including failover after switching off a core router.",
      pdf:     "assets/career-episode-4.pdf",
      images: [
        { src: "images/ce4-1.jpg", caption: "Overall Enterprise Network Topology" },
        { src: "images/ce4-2.jpg", caption: "Failover Test After Core Router Shutdown" },
        { src: "images/ce4-3.jpg", caption: "Centralized AAA Authentication Login" }
      ]
    },
  ],

  /* ---------- ২. PROFESSIONAL TRAINING ----------
     নতুন course: logo আপলোড করুন images/ ফোল্ডারে, তারপর একটি লাইন কপি করুন।
     status: "Ongoing"  — চলমান course হলে লিখুন; শেষ হলে "" (ফাঁকা) রাখুন।           */
  training: [
    { title: "Factory Automation Using PLC with SCADA", place: "Training Institute for Chemical Industries (TICI), BCIC", logo: "images/tici.png", status: "" },
    { title: "Electrical Power Generation & Power Plant Technology", place: "Training Institute for Chemical Industries (TICI), BCIC", logo: "images/tici.png", status: "" },
    { title: "Calibration and Maintenance Procedure of Process Instruments", place: "Petromax Refinery Limited", logo: "images/petromax.png", status: "" },
    { title: "Fire Fighting System (FFS), Fire Detection System (FDS) & Fire Safety Assessment (FSA)", place: "Engineering Staff College, Bangladesh", logo: "images/escb.png", status: "" },
    { title: "Professional Electrical AutoCAD Master Course", place: "CADD CORE Training & IT Services", logo: "images/caddcore.png", status: "" },
    { title: "Networking Basics", place: "Cisco Networking Academy", logo: "images/cisco.png", status: "" },
    { title: "Complete Network Engineering Career Track (Cisco + MikroTik)", place: "Ostad", logo: "images/ostad.png", status: "" },
    { title: "Fortinet FortiGate Firewall (NSE 4)", place: "CSL Networking Academy", logo: "images/csl.png", status: "Ongoing" },
    { title: "30 Days Internship on Solar PV System Design", place: "Gobeshona Learning Academy", logo: "images/gobeshona.png", status: "" },
    { title: "Spoken English & Phonetics", place: "Mentors’", logo: "images/mentors.png", status: "" },
    { title: "Web Application Development with PHP", place: "BASIS Institute of Technology & Management (BITM)", logo: "images/bitm.png", status: "" },
    { title: "Professional Graphic Design", place: "Creative IT Institute", logo: "images/creative-it.png", status: "" },
  ],

  /* ---------- ৩. EDUCATION ----------
     certificate = সার্টিফিকেট/রিপোর্টের ছবি (images/ ফোল্ডারে)। ছবি না থাকলে অংশটা লুকিয়ে থাকে। */
  education: [
    { title: "Postgraduate Diploma in Project Management", place: "Academy of Business Professionals (ABP), endorsed by CPD, UK", logo: "images/abp.png", certificate: "images/cert-pgdpm.jpg" },
    { title: "B.Sc. in Electrical & Electronics Engineering (EEE)", place: "Premier University, Chattogram — 2017", logo: "images/puc.png", certificate: "images/cert-bsc.jpg" },
  ],

  /* ---------- ৪. CREDENTIALS & ASSESSMENTS ----------
     certificate = সার্টিফিকেট/রিপোর্টের ছবি (images/ ফোল্ডারে)। ছবি না থাকলে অংশটা লুকিয়ে থাকে। */
  credentials: [
    { title: "Educational Credential Assessment (ECA)", place: "World Education Services (WES) – Canada (IRCC)", logo: "images/canada-flag.png", certificate: "images/cred-wes.png" },
    { title: "Engineering Skill Assessment", place: "Engineers Australia (EA) – Migration Skills Assessment", logo: "images/ea.png", certificate: "images/cred-ea.png" },
  ],

  /* ---------- ৫. SOFTWARE SKILLS ----------
     নতুন গ্রুপ: একটি ব্লক কপি করুন। items-এর ভেতরে প্রতিটি সফটওয়্যার আলাদা "..." এ, কমা দিয়ে।  */
  software: [
    { title: "Yokogawa", items: ["Logic Designer", "Resource Configurator", "Workbench", "FAST/TOOLS"] },
    { title: "Rockwell Automation", items: ["RSLogix 500 and RSLogix 5000", "RSLinx Classic", "FactoryTalk View Studio ME"] },
    { title: "Siemens", items: ["TIA Portal V15/V16", "SIMATIC WinCC Unified"] },
    { title: "Other Automation Tools", items: ["OpenPLC Editor", "Advanced HMI", "SPA2 Configuration"] },
    { title: "Engineering & Design", items: ["AutoCAD Electrical 2023", "DIALux Evo", "DesignTools PipeSizer"] },
    { title: "Networking & Virtualization", items: ["Cisco Packet Tracer", "VMware Workstation", "Winbox"] },
    { title: "Project & Office", items: ["Microsoft Project", "Microsoft Office"] },
  ],

  /* ---------- ৬. LANGUAGE SKILLS ---------- */
  languages: [
    { title: "Bengali", text: "Native proficiency" },
    { title: "English", text: "Professional working proficiency (IELTS 6.5)" },
  ],

  /* ---------- ৭. MY NOTES ----------
     নতুন নোট: PDF আপলোড করুন assets/ ফোল্ডারে, তারপর নিচের উদাহরণ কপি করে notes: [ ] এর ভেতরে বসান।   */
  notes: [
    { title: "Note title 1", text: "এক-দুই লাইনে নোটের বিষয় লিখুন।", pdf: "assets/note-1.pdf" },
    { title: "Note title 2", text: "এক-দুই লাইনে নোটের বিষয় লিখুন।", pdf: "assets/note-2.pdf" },
    // নতুন নোট যোগ করতে উপরের একটি লাইন কপি করে এখানে বসান।
  ]

};
