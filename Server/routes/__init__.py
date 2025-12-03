"""
Routes package initialization.
Exports authentication blueprint.
"""

from .auth import auth_bp

__all__ = ['auth_bp']
