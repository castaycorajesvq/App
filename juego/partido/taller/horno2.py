from campo import *
from esc import *
import mundo,mathutils
D,F=campo();sc,obs,luz=monta(D)
for i,(x,y,z) in enumerate(F):
    l=bpy.data.lights.new('l','SPOT');l.energy=52000;l.color=(.93,.97,1);l.shadow_soft_size=.5;l.spot_size=math.radians(120);l.spot_blend=.9;o=bpy.data.objects.new('l',l);o.location=(x,-z,y);a=mathutils.Vector((x,-z,y));b=mathutils.Vector((-x*.1,-(CZ+(z-CZ)*.55),0));o.rotation_euler=(b-a).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
if len(sys.argv)>1:
    sc.cycles.samples=24;sc.cycles.use_denoising=True;sc.render.resolution_x=420;sc.render.resolution_y=620;sc.view_settings.view_transform='AgX';sc.view_settings.exposure=-2.4
    cam(sc,(3,6.3,-168),(1,4,-235),80);sc.render.filepath='/tmp/p3d/d0.png';bpy.ops.render.render(write_still=True)
    cam(sc,(3,3.6,-163.5),(3,6.4,-175),75);sc.render.filepath='/tmp/p3d/d1.png';bpy.ops.render.render(write_still=True)
else:
    cy=sc.cycles;cy.max_bounces=3;cy.sample_clamp_indirect=30;cy.use_adaptive_sampling=False;n='D';o,g,lm,S=obs[n];im=bpy.data.images.new('L',S,S,float_buffer=True)
    for M in bpy.data.materials:
        nd=M.node_tree.nodes
        if 'LM' in nd: nd['LM'].image=im;nd.active=nd['LM'];nd['LM'].select=True
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;o.data.uv_layers.active=o.data.uv_layers['lm']
    cy.samples=64;b=sc.render.bake;b.use_pass_color=False;b.margin=2;b.margin_type='EXTEND';bpy.ops.object.bake(type='DIFFUSE',uv_layer='lm',use_clear=True)
    a=np.empty(S*S*4,np.float32);im.pixels.foreach_get(a);np.save('lmD.npy',a.reshape(S,S,4)[::-1].astype(np.float16));print('D LISTO',a.mean())
