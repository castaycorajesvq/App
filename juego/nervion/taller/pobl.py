# sevillistas ligeros para las vistas generales
import gente as g,bpy,os
os.makedirs('lp',exist_ok=True)
for ti in range(12):
    A,M=g.carga(ti);W=A.matrix_world;L=[]
    for ac,f in(('bufanda',1),('anima',2),('palmas',1)):
        g.pose(A,ti,ac,f,6);W=A.matrix_world;A.location.z-=min((W@A.pose.bones[g.B+l+' Toe0'].head).z for l in 'LR')-.03;bpy.context.view_layer.update();W=A.matrix_world
        ex=None
        if ac=='bufanda': P=[W@A.pose.bones[g.B+l+' Finger1'].head for l in 'RL'];ex=g.banda(P[0],P[1],.22,.09,0,ti%4 if ti%4!=2 else 0,'bf')
        elif ti%3!=1: ex=g.cuello(A,M,2)
        dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(M.evaluated_get(dg),preserve_all_data_layers=True,depsgraph=dg);o=bpy.data.objects.new('t',me);o.matrix_world=M.matrix_world.copy();bpy.context.scene.collection.objects.link(o);d=o.modifiers.new('d','DECIMATE');d.ratio=.16
        dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg),depsgraph=dg);me.transform(o.matrix_world);bpy.data.objects.remove(o);p=bpy.data.objects.new(f'P{ti}_{ac}',me);bpy.context.scene.collection.objects.link(p)
        if ex:
            m2=ex.data
            bpy.ops.object.select_all(action='DESELECT');p.select_set(True);ex.select_set(True);bpy.context.view_layer.objects.active=p;bpy.ops.object.join()
        L.append(p);p.name=f'P{ti}_{ac}'
    for im in bpy.data.images:
        if im.size[0]>256: im.scale(256,256*im.size[1]//im.size[0]);im.pack()
    bpy.data.libraries.write(f'/tmp/lnv/lp/{ti}.blend',set(L),fake_user=True);print(ti,[len(x.data.polygons) for x in L],flush=True)
