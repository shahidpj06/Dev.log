# Stage 1: Get the UV executable
FROM ghcr.io/astral-sh/uv:0.13.13 AS uv

# Setup python
FROM python:3.13-slim

# copy UV into the python image
COPY --from=uv /uv /uvx /bin/

# python and uv configuration
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
ENV UV_COMPILE_BYTECODE=1
ENV UV_LINK_MODE=copy
ENV PATH="/app/.venv/bin:$PATH"

# set the working directory
WORKDIR /app

# copy dependecy files first
COPY pyproject.toml uv.lock ./

# install dependencies using the lock file
RUN uv sync --frozen --no-install-project

# copy the application source code
COPY . .

# django application port
EXPOSE 8000

# Start django development server
CMD ["sh", "-c", "gunicorn config.wsgi:application --bind 0.0.0.0:${PORT:-8000} --access-logfile - --error-logfile -"]