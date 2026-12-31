// app/illust/illustData.tsx
export type Illustration = {
  thumb: string;
  full: string;
  alt: string;
  updatedAt?: string; // 更新日 'YYYY-MM-DD'。この日から7日間だけ NEW バッジを表示（自動で消える）
  comment: string; //
};

export const illustrations: Illustration[] = [
    {
        // src: '/images/illust/025.jpg',
        thumb: "https://res.cloudinary.com/dqx46otx4/image/upload/v1798694218/%E8%91%B5_%E6%A4%BF%E3%81%AE%E3%82%B3%E3%83%94%E3%83%BC_dnkzd4.jpg",
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1798694004/%E8%91%B5_%E6%A4%BF_bh0iq6.jpg',
        alt: '',
        // updatedAt: 'YYYY-MM-DD',
        comment:'',
    },
    {
        // src: '/images/illust/025.jpg',
        thumb: "https://res.cloudinary.com/dqx46otx4/image/upload/v1787301674/%E3%81%BB%E3%81%AE%E3%81%BC%E3%81%AE_%E8%91%B5_%E6%A4%BF_%E3%81%AE%E3%82%B3%E3%83%94%E3%83%BC_dwgibo.jpg",
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1787301276/%E3%81%BB%E3%81%AE%E3%81%BC%E3%81%AE_%E8%91%B5_%E6%A4%BF_aghmz5.jpg',
        alt: '',
        // updatedAt: 'YYYY-MM-DD',
        comment: `葵と椿のほのぼの夏イラストです☀️
                  有線イヤホンはいいぞ`,
    },
    {
        // src: '/images/illust/025.jpg',
        thumb: "https://res.cloudinary.com/dqx46otx4/image/upload/v1774658024/D162BBB1-B6AF-4B53-8239-6BDC5E60B3A2_1_201_a_dmwqql.jpg",
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1774658036/EB44C755-F10A-49D0-AFFC-EBD6DDAFCB91_wfnpqs.jpg',
        alt: '',
        // updatedAt: 'YYYY-MM-DD',
        comment: `バレンタイン企画３回目！
                  最後は楓と桜です🫶
                  やっとペア全員描けました✨`,
    },
    {
        // src: '/images/illust/025.jpg',
        thumb: "https://res.cloudinary.com/dqx46otx4/image/upload/v1772439937/%E3%83%8F%E3%82%99%E3%83%AC%E3%83%B3%E3%82%BF%E3%82%A4%E3%83%B3%E8%93%AE_%EF%B8%8F%E8%98%AD_3_sn7h4z.jpg",
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1772439948/%E3%83%8F%E3%82%99%E3%83%AC%E3%83%B3%E3%82%BF%E3%82%A4%E3%83%B3%E8%93%AE_%EF%B8%8F%E8%98%AD_n1gzxw.jpg',
        alt: '',
        // updatedAt: 'YYYY-MM-DD',
        comment: `バレンタイン企画２回目！
                  今回は蓮と蘭のイラストです🫶
                  第三回目もよろぴくです😎`,
    },
    {
        // src: '/images/illust/024.jpg',
        thumb: "https://res.cloudinary.com/dqx46otx4/image/upload/v1770620253/thumb024_shvshy.jpg",
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1770619167/%E3%83%8F%E3%82%99%E3%83%AC%E3%83%B3%E3%82%BF%E3%82%A4%E3%83%B3%E8%91%B5_%EF%B8%8F%E6%A4%BF_h9771s.jpg',
        alt: '',
        // updatedAt: 'YYYY-MM-DD',
        comment: `バレンタイン企画で制服姿じゃない
                  葵と椿のイラストを描きました✏️ 
                  第二弾もありますので、よろぴく🫶`,
    },
    {
        // src: '/images/illust/023.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225284/023_r9crtj.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225284/023_r9crtj.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/022.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225248/022_gznv5r.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225248/022_gznv5r.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/021.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225138/021_psoz8o.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225138/021_psoz8o.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/020-1.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225167/020_s2ydvl.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225167/020_s2ydvl.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/020.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225289/020-1_s8dngv.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225289/020-1_s8dngv.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/019.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225143/019_z4ein7.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225143/019_z4ein7.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/018.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225208/018_ik0vq2.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225208/018_ik0vq2.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/017.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225223/017_izrk0n.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225223/017_izrk0n.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/016.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225238/016_tifmev.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225238/016_tifmev.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/015.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225159/015_dtcuvv.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225159/015_dtcuvv.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/014.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225168/014_q0addl.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225168/014_q0addl.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/013.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225194/013_cn84rp.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225194/013_cn84rp.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/012.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225201/012_xupc05.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225201/012_xupc05.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/011.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225199/011_cp67xo.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225199/011_cp67xo.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/010.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225143/010_dpqctb.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225143/010_dpqctb.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/009.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225153/009_xfbilp.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225153/009_xfbilp.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/008.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225285/008_lnpq9i.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225285/008_lnpq9i.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/007.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225248/007_u1ifp6.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225248/007_u1ifp6.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/006.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225197/006_qxlwab.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225197/006_qxlwab.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/005.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225240/005_hrw5jg.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225240/005_hrw5jg.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/004.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225137/004_mjqeea.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225137/004_mjqeea.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/003.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225166/003_rb8ysr.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225166/003_rb8ysr.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/002.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225150/002_cocqyp.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225150/002_cocqyp.jpg',
        alt: '',
        comment:'',
    },
    {
        // src: '/images/illust/001.jpg',
        thumb: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225279/001_c00n52.jpg',
        full: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1754225279/001_c00n52.jpg',
        alt: '',
        comment:'',
    },
];
