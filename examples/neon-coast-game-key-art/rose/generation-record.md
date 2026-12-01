# 红玫瑰肖像（手绘加强版）

[对应原照](source-photo.jpg) · [可直接复制的整图提示词](poster-prompt.txt)

1. 上半使用 [实际扩景指令](working/upper-outpaint-prompt.txt) 与 [原尺寸扩景版式参考 PNG](working/upper-guide.png) 延展左右林地。合成将原照主体放回中央，仅在两侧背景过渡。
2. 下半使用 [初版实际转绘指令](working/lower-generation-prompt.txt) 与原照生成 [原尺寸初版下半 PNG](working/generated-lower.png)。这个画面也是下半背景和字标的来源，同时作为下一步编辑底图。
3. 将初版下半和原照一起提交 [实际人物及花束重绘指令](working/lower-v2-generation-prompt.txt)，得到 [原尺寸人物重绘底图 PNG](working/generated-lower-v2.png)。再把该底图与原照提交 [实际脸部与头发重绘指令](working/face-v2-generation-prompt.txt)。
4. 将手绘加强后的人物及邻近背景接入初版下半。最终画面为 1536 × 2048，上半和左下字标保持初版像素。
