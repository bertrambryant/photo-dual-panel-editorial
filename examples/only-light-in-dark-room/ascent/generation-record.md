# ASCENT 实际生成记录

初版以[对应原照](source-photo.jpg)为图像输入，提交[实际整图提示词](base-prompt.txt)，采用直出海报的下半区。上半区由原照等比裁切。疏排复测以[原尺寸下半区 PNG](grid-cleanup-reference.png)为去除密集十字的参照，提交[实际去十字提示词](grid-cleanup-prompt.txt)，使用生成的干净底图局部去除十字。

柔焦复测时，以[实际引用的原尺寸定位稿 PNG](soft-focus-reference.png)作为图像输入，提交[实际柔焦提示词](soft-focus-prompt.txt)。把生成结果的右侧光源、主体受光边及脚下反光合回原版，保留上半区照片和标题，局部将锐利十字叠回光晕内。成品 1086 × 1448 像素，上下各 undefined 像素。

[对应原照](source-photo.jpg) · [可直接复制的整图提示词](poster-prompt.txt) · [柔焦版预览](../ascent.webp)
