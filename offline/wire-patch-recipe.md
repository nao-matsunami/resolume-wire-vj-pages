# Resolume Wire Patch Recipe

Initial daily patch: `Wire ISF Node Pulse`

Patch type:

```text
Category: Source
Target host: Resolume Arena / Avenue 7.4+
Loop: 16 seconds
Distribution: .wired for editable, .cwired for commercial non-editable
```

Suggested node graph:

```text
Transport
  -> Phase / Beat Loop
  -> Float Input: Speed
  -> Float Input: Intensity
  -> Color Input: Color A
  -> Color Input: Color B
  -> FFT In / optional beat modulation
  -> ISF Node using WireIsfNodePulse.fs
  -> Feedback / Mix
  -> Output
```

Dashboard inputs:

```text
1. Speed      0.25 - 2.00
2. Intensity 0.00 - 1.50
3. Trail     0.00 - 1.00
4. Color A
5. Color B
6. Beat Gate trigger
```

Build notes:

```text
Save as .wire while editing.
Compile as .wired when users should learn/remix.
Compile as .cwired when selling a locked patch.
Test in Arena/Avenue as Source, then render MP4 / alpha MOV from Resolume.
```
