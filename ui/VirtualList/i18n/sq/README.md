# VirtualList Lista virtuale

Përdoret së bashku me `Scroll` për të renderuar lista të gjata brenda fushës së dukshme, duke mbështetur rreshtat e ndërprera dhe rreshtat në rrjet me lartësi të barabartë. Demonstrimi përfshin dhjetë mijë regjistra.

`VirtualList(view, list, estimate, render, grid = false)` kthen `{ init, reveal, unmount }`.

- `view` merr `scrollView(inner)`, ndërsa `list` është elementi që përmban opsionet, zakonisht vetë `inner`.
- `estimate` është lartësia e vlerësuar e çdo rreshti, në pikselë, pa përfshirë hapësirën ndërmjet rrjetit. Për rrjete me shumë kolona, përcaktoni `grid = true`.
- `render(start, end)` përditëson në mënyrë sinkrone elementet e drejtpërdrejta nënë; intervali e përfshin pikën fillestare, por jo atë përfundimtare. Gjatë klikimit, numri lokal i rendit duhet të shtohet me `start`.
- `init(count)` rivendos pozicionin pasi të ndryshojë të dhëna. Kur ka deri në 32 elemente, i renderon të gjitha drejtpërdrejt.
- `reveal(index, block)` kalon te elementi i caktuar; në mënyrë parazgjedhore, lëviz vetëm aq sa është e nevojshme, por mund të përcaktohet edhe `'center'` për ta qendërzuar.
- `unmount()` heq dëgjuesit dhe rivendos stilin e zëvendësues; elementet nënë të listës administrohen nga thirrësi.
