# 红外套俯拍

[对应原照](source-photo.jpg) · [可直接复制的整图提示词](poster-prompt.txt)

1. 上半使用 [实际生成指令](working/upper-outpaint-prompt.txt) 与 [原尺寸扩景版式参考 PNG](working/upper-guide.png)，延展两侧路面并生成无字纸盒区域。合成时使用原照中的人物和道具，以生成画面填充两侧路面及纸盒局部。袖口旁放大仍可见少量印字残边。
2. 下半用 [实际转绘指令](working/lower-generation-prompt.txt) 与同一原照生成横版插画。保留俯拍、步态、粉袋和纸盒，以临海步道和暖光轮廓转绘。
3. 成品由两个 1536 × 1024 的区域直接相接。
