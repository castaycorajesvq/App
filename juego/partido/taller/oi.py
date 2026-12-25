import ctypes;ctypes.CDLL('/usr/local/lib/libtbb.so.12.21',mode=ctypes.RTLD_GLOBAL)
import oidn;print([x for x in dir(oidn) if not x.startswith('_')])
