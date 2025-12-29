## Diagrammes Mermaid (mémorisation des grades)

Lis chaque colonne **du bas vers le haut** (du grade le plus bas au plus haut).

```mermaid
flowchart TB
  %% =======================
  %% Police (ordre Excel)
  %% =======================
  subgraph Police
    direction TB
    P01["1. Gendarme"]
    P02["2. Appointé"]
    P03["3. Caporal"]
    P04["4. Sergent-chef"]
    P05["5. Sergent-major"]
    P06["6. Lieutenant"]
    P07["7. Premier-lieutenant"]
    P08["8. Capitaine"]
    P09["9. Major"]
    P10["10. Lieutenant-colonel"]
    P11["11. Colonel"]

    P01 --> P02 --> P03 --> P04 --> P05 --> P06 --> P07 --> P08 --> P09 --> P10 --> P11
  end

  %% =======================
  %% SPM (ordre Excel)
  %% =======================
  subgraph SPM
    direction TB
    S01["1. Aspirant"]
    S02["2. Agent"]
    S03["3. Appointé"]
    S04["4. Caporal"]
    S05["5. Sergent"]
    S06["6. Sergent-major"]
    S07["7. Lieutenant"]
    S08["8. Premier-lieutenant"]
    S09["9. Capitaine"]

    S01 --> S02 --> S03 --> S04 --> S05 --> S06 --> S07 --> S08 --> S09
  end

  %% Simple style (optionnel)
  classDef police fill:#e8f0ff,stroke:#315efb,color:#0b1b5a;
  classDef spm fill:#fff2e6,stroke:#d35400,color:#4a2500;
  class P01,P02,P03,P04,P05,P06,P07,P08,P09,P10,P11 police;
  class S01,S02,S03,S04,S05,S06,S07,S08,S09 spm;
```

