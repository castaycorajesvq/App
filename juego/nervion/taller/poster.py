import gente as g,bpy
for ti,k in((1,0),(9,1),(0,3),(8,0)):
    A,M=g.carga(ti);sc=bpy.context.scene;g.luces(sc);g.camara(sc,540,900);sc.cycles.samples=40
    g.pose(A,ti,'bufanda',1,6);W=A.matrix_world;z0=min((W@A.pose.bones[g.B+l+' Toe0'].head).z for l in 'LR');A.location.z-=z0-.03;A.location.x-=(W@A.pose.bones[g.B+'Pelvis'].head).x;bpy.context.view_layer.update();W=A.matrix_world
    P=[W@A.pose.bones[g.B+l+' Finger1'].head for l in 'RL'];g.banda(P[0],P[1],.21,.08,0,k,'bf');sc.render.filepath=f'/tmp/lnv/po{ti}.png';bpy.ops.render.render(write_still=True)
