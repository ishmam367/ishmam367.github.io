---
title: Spotting handwriting a model has never seen
topic: Out-of-distribution detection
short: OOD detection
order: 1
start: 2024-10
end: 2025-03
accent: teal
question: Can a writer-identification model tell when a page comes from a writer outside its training data?
keyNumbers:
  - { value: "7", label: "detection methods" }
  - { value: "7", label: "architectures" }
  - { value: "1", label: "shared evaluation pipeline" }
did: Implemented and compared ODIN, ViM, DICE, GradNorm, DNN, MSP and energy-based detection on the ScriptNet Historical-WI dataset. Trained and compared CNNs (DenseNet, ResNet, RepVGG, BiT) and Vision Transformers (ViT, Swin, DeiT) with tuned hyperparameters, so every method is judged the same way.
outcome: A baseline that can be extended to new architectures and evaluation methods.
tools: [Python, PyTorch, scikit-learn]
visual:
  kind: method-grid
  methods: [ODIN, ViM, DICE, GradNorm, DNN, MSP, Energy]
  architectures: [DenseNet, ResNet, RepVGG, BiT, ViT, Swin, DeiT]
  groups:
    - { label: CNNs, span: 4 }
    - { label: Vision Transformers, span: 3 }
---
