// 二次創作作品のデータ（番外編 SubComicData.tsx と同じ形式）
// URL         : あとがきなどへのリンク（任意）
// isContinued : true にすると「つづく」ボタンを表示（任意・クリックしても反応しない）
export type NijisousakuItem = {
    title: string;
    thumbnail: string;
    pages: string[];
    URL?: string;
    isContinued?: boolean;
};

export const nijisousakuList: NijisousakuItem[] = [
    {
        title: '02.②らんま1/2【20巻】猫魔鈴回の乱あ妄想漫画',
        thumbnail: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1794559242/%E9%99%A4%E5%A4%9C%E3%81%AE%E5%91%AA%E3%81%84_%E3%81%AE%E3%82%B3%E3%83%94%E3%83%BC6_np04wt.jpg',
        pages: [
            'https://res.cloudinary.com/dqx46otx4/image/upload/v1794559242/%E9%99%A4%E5%A4%9C%E3%81%AE%E5%91%AA%E3%81%84_%E3%81%AE%E3%82%B3%E3%83%94%E3%83%BC_jwfvin.jpg',
            'https://res.cloudinary.com/dqx46otx4/image/upload/v1794559243/%E9%99%A4%E5%A4%9C%E3%81%AE%E5%91%AA%E3%81%84_%E3%81%AE%E3%82%B3%E3%83%94%E3%83%BC2_ouzpmr.jpg',
            'https://res.cloudinary.com/dqx46otx4/image/upload/v1794559242/%E9%99%A4%E5%A4%9C%E3%81%AE%E5%91%AA%E3%81%84_%E3%81%AE%E3%82%B3%E3%83%94%E3%83%BC3_hri0uf.jpg',
            'https://res.cloudinary.com/dqx46otx4/image/upload/v1794559241/%E9%99%A4%E5%A4%9C%E3%81%AE%E5%91%AA%E3%81%84_%E3%81%AE%E3%82%B3%E3%83%94%E3%83%BC4_rwzk7f.jpg',
            'https://res.cloudinary.com/dqx46otx4/image/upload/v1794559242/%E9%99%A4%E5%A4%9C%E3%81%AE%E5%91%AA%E3%81%84_%E3%81%AE%E3%82%B3%E3%83%94%E3%83%BC5_kh7pxh.jpg',
        ],
        isContinued: true,
        // URL: 'https://example.com',
    },
    {
        title: '01.①らんま1/2【20巻】猫魔鈴回の乱あ妄想漫画',
        thumbnail: 'https://res.cloudinary.com/dqx46otx4/image/upload/v1794559242/%E9%99%A4%E5%A4%9C%E3%81%AE%E5%91%AA%E3%81%84_%E3%81%AE%E3%82%B3%E3%83%94%E3%83%BC6_abco07.jpg',
        pages: [
            'https://res.cloudinary.com/dqx46otx4/image/upload/v1794559241/%E9%99%A4%E5%A4%9C%E3%81%AE%E5%91%AA%E3%81%84_%E3%81%AE%E3%82%B3%E3%83%94%E3%83%BC_d9qffs.jpg',
            'https://res.cloudinary.com/dqx46otx4/image/upload/v1794559241/%E9%99%A4%E5%A4%9C%E3%81%AE%E5%91%AA%E3%81%84_%E3%81%AE%E3%82%B3%E3%83%94%E3%83%BC2_ggfubn.jpg',
            'https://res.cloudinary.com/dqx46otx4/image/upload/v1794559241/%E9%99%A4%E5%A4%9C%E3%81%AE%E5%91%AA%E3%81%84_%E3%81%AE%E3%82%B3%E3%83%94%E3%83%BC3_n6zdcw.jpg',
            'https://res.cloudinary.com/dqx46otx4/image/upload/v1794559241/%E9%99%A4%E5%A4%9C%E3%81%AE%E5%91%AA%E3%81%84_%E3%81%AE%E3%82%B3%E3%83%94%E3%83%BC4_mplb0p.jpg',
            'https://res.cloudinary.com/dqx46otx4/image/upload/v1794559241/%E9%99%A4%E5%A4%9C%E3%81%AE%E5%91%AA%E3%81%84_%E3%81%AE%E3%82%B3%E3%83%94%E3%83%BC5_x475yc.jpg',
        ],
        isContinued: true,
        // URL: 'https://example.com',
    },
];
